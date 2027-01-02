import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@4.6.6'

// ---------------------------------------------------------------------------
// Captcha: the server issues a signed colour-grid challenge and checks the
// visitor's answer itself. The browser's own "verified" flag is never trusted.
// ---------------------------------------------------------------------------
const COLORS = ['red', 'blue', 'green', 'orange'] as const
const CODES = 'rbgo'
const GRID_SIZE = 16
const CHALLENGE_TTL_MS = 30 * 60 * 1000

const encoder = new TextEncoder()

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (const b of bytes) binary += String.fromCharCode(b)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (value.length % 4)) % 4)
  const binary = atob(padded)
  return Uint8Array.from(binary, (c) => c.charCodeAt(0))
}

async function signingKey(): Promise<CryptoKey> {
  const secret = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  if (!secret) throw new Error('Signing secret is not configured')
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(`contact-captcha:${secret}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  )
}

function randomInt(max: number): number {
  const buf = new Uint32Array(1)
  crypto.getRandomValues(buf)
  return buf[0] % max
}

async function createChallenge() {
  const target = randomInt(COLORS.length)
  const cells = Array.from({ length: GRID_SIZE }, () => randomInt(COLORS.length))
  // Guarantee at least two squares of the target colour
  cells[randomInt(GRID_SIZE)] = target
  cells[randomInt(GRID_SIZE)] = target
  const payload = toBase64Url(encoder.encode(JSON.stringify({
    g: cells.map((c) => CODES[c]).join(''),
    t: CODES[target],
    e: Date.now() + CHALLENGE_TTL_MS,
    n: crypto.randomUUID(),
  })))
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await signingKey(), encoder.encode(payload)))
  return {
    grid: cells.map((c) => COLORS[c]),
    targetColor: COLORS[target],
    token: `${payload}.${toBase64Url(sig)}`,
  }
}

/** Returns the single-use nonce when the answer is correct, otherwise null. */
async function verifyCaptcha(token: unknown, selection: unknown): Promise<string | null> {
  if (typeof token !== 'string' || token.length > 2000 || !Array.isArray(selection)) return null
  const [payload, sig] = token.split('.')
  if (!payload || !sig) return null
  try {
    const valid = await crypto.subtle.verify('HMAC', await signingKey(), fromBase64Url(sig), encoder.encode(payload))
    if (!valid) return null
    const data = JSON.parse(new TextDecoder().decode(fromBase64Url(payload)))
    if (typeof data.e !== 'number' || data.e < Date.now()) return null
    if (typeof data.g !== 'string' || data.g.length !== GRID_SIZE || typeof data.n !== 'string') return null
    const expected = new Set<number>()
    for (let i = 0; i < GRID_SIZE; i++) if (data.g[i] === data.t) expected.add(i)
    const chosen = new Set<number>()
    for (const value of selection) {
      if (!Number.isInteger(value) || value < 0 || value >= GRID_SIZE) return null
      chosen.add(value)
    }
    if (expected.size === 0 || chosen.size !== expected.size) return null
    for (const i of expected) if (!chosen.has(i)) return null
    return data.n
  } catch {
    return null
  }
}

// ---------------------------------------------------------------------------
// Input validation
// ---------------------------------------------------------------------------
const optionalText = (max: number) =>
  z.string().trim().max(max).nullish().transform((v) => (v ? v : undefined))

const jsonBlob = z.unknown().optional().refine(
  (v) => v === undefined || JSON.stringify(v ?? null).length <= 20000,
  'Too much data',
)

const formSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: optionalText(50),
  company: optionalText(200),
  jobTitle: optionalText(200),
  website: optionalText(255),
  companySize: optionalText(100),
  industry: optionalText(100),
  servicesInterested: z.array(z.string().trim().max(200)).max(30).default([]),
  projectDescription: optionalText(5000),
  timeline: optionalText(100),
  budgetRange: optionalText(100),
  urgency: optionalText(100),
  preferredContactMethod: optionalText(100),
  bestTimeToCall: optionalText(100),
  meetingType: optionalText(100),
  additionalNotes: optionalText(5000),
  browserInfo: jsonBlob,
  screenInfo: jsonBlob,
  timezoneInfo: jsonBlob,
  referralInfo: jsonBlob,
  sessionInfo: jsonBlob,
  formCompletionTime: z.number().int().min(0).max(86_400_000).optional(),
})

type ContactFormData = z.infer<typeof formSchema>

async function getLocationFromIP(ip: string) {
  try {
    const response = await fetch(`http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,message,country,countryCode,region,regionName,city,lat,lon,timezone,isp,org,query`)
    const data = await response.json()

    if (data.status === 'success') {
      return {
        ip: data.query,
        city: data.city,
        state: data.regionName,
        country: data.country,
        countryCode: data.countryCode,
        latitude: data.lat,
        longitude: data.lon,
        timezone: data.timezone,
        isp: data.isp,
        organization: data.org,
      }
    }
  } catch (_error) {
    console.error('IP geolocation lookup failed')
  }

  return {
    ip,
    city: 'Unknown',
    state: 'Unknown',
    country: 'Unknown',
    countryCode: 'XX',
    latitude: null,
    longitude: null,
    timezone: 'Unknown',
    isp: 'Unknown',
    organization: 'Unknown',
  }
}

function calculateLeadScore(formData: ContactFormData): number {
  let score = 0

  if (formData.companySize) {
    if (formData.companySize.includes('1000+')) score += 30
    else if (formData.companySize.includes('500-1000')) score += 25
    else if (formData.companySize.includes('100-500')) score += 20
    else if (formData.companySize.includes('50-100')) score += 15
    else score += 10
  }

  if (formData.industry === 'Financial Services' || formData.industry === 'Healthcare') {
    score += 25
  } else {
    score += 10
  }

  if (formData.budgetRange) {
    if (formData.budgetRange.includes('$500,000+')) score += 30
    else if (formData.budgetRange.includes('$100,000 - $500,000')) score += 25
    else if (formData.budgetRange.includes('$50,000 - $100,000')) score += 20
    else score += 10
  }

  if (formData.urgency === 'Immediate') score += 20
  else if (formData.urgency === 'High') score += 15
  else if (formData.urgency === 'Medium') score += 10
  else score += 5

  if (formData.servicesInterested.length > 1) score += 10
  else score += 5

  const completedFields = Object.values(formData).filter((value) =>
    value !== null && value !== undefined && value !== ''
  ).length
  score += Math.min(completedFields, 15)

  return Math.min(score, 100)
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    status,
  })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // deno-lint-ignore no-explicit-any
    let body: any
    try {
      body = await req.json()
    } catch {
      return json({ success: false, code: 'invalid', error: 'Invalid request' }, 400)
    }
    if (!body || typeof body !== 'object') {
      return json({ success: false, code: 'invalid', error: 'Invalid request' }, 400)
    }

    // Step 1: hand out a fresh verification challenge
    if (body.action === 'challenge') {
      return json({ success: true, ...(await createChallenge()) })
    }

    // Step 2: the server checks the visitor's answer itself
    const nonce = await verifyCaptcha(body.captchaToken, body.captchaSelection)
    if (!nonce) {
      return json({ success: false, code: 'captcha', error: 'Security verification failed or expired' }, 400)
    }

    const parsed = formSchema.safeParse(body)
    if (!parsed.success) {
      return json({ success: false, code: 'invalid', error: 'Invalid form data', fields: parsed.error.flatten().fieldErrors }, 400)
    }
    const formData = parsed.data
    // deno-lint-ignore no-explicit-any
    const browserInfo = formData.browserInfo as any
    // deno-lint-ignore no-explicit-any
    const referralInfo = formData.referralInfo as any

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    )

    const clientIP = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      '127.0.0.1'

    const locationData = await getLocationFromIP(clientIP)
    const leadScore = calculateLeadScore(formData)

    const submissionData = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      job_title: formData.jobTitle,
      website: formData.website,
      company_size: formData.companySize,
      industry: formData.industry,
      services_interested: formData.servicesInterested,
      project_description: formData.projectDescription,
      timeline: formData.timeline,
      budget_range: formData.budgetRange,
      urgency: formData.urgency,
      preferred_contact_method: formData.preferredContactMethod,
      best_time_to_call: formData.bestTimeToCall,
      meeting_type: formData.meetingType,
      additional_notes: formData.additionalNotes,
      ip_address: locationData.ip,
      city: locationData.city,
      state: locationData.state,
      country: locationData.country,
      country_code: locationData.countryCode,
      timezone: locationData.timezone,
      isp: locationData.isp,
      browser_info: formData.browserInfo,
      screen_info: formData.screenInfo,
      timezone_info: formData.timezoneInfo,
      referral_page: typeof referralInfo?.referrer === 'string' && referralInfo.referrer ? referralInfo.referrer.slice(0, 2000) : 'Direct',
      cta_source: typeof referralInfo?.ctaSource === 'string' && referralInfo.ctaSource ? referralInfo.ctaSource.slice(0, 200) : 'Unknown',
      user_agent: typeof browserInfo?.userAgent === 'string' ? browserInfo.userAgent.slice(0, 1000) : undefined,
      session_data: formData.sessionInfo,
      form_completion_time: formData.formCompletionTime,
      form_interaction_data: {
        screenInfo: formData.screenInfo,
        timezoneInfo: formData.timezoneInfo,
        referralInfo: formData.referralInfo,
        locationData,
      },
      // True only because the server checked the answer above; each proof works once.
      captcha_verified: true,
      captcha_nonce: nonce,
      lead_score: leadScore,
      lead_status: leadScore >= 70 ? 'hot' : leadScore >= 40 ? 'warm' : 'cold',
    }

    const { data, error } = await supabase
      .from('contact_submissions')
      .insert(submissionData)
      .select('id')

    if (error) {
      if (error.code === '23505') {
        return json({ success: false, code: 'captcha', error: 'Security verification was already used' }, 400)
      }
      console.error('Database error:', error.code)
      return json({ success: false, code: 'server', error: 'Could not save the submission' }, 500)
    }

    console.log('Contact form submitted successfully:', data[0].id)

    return json({
      success: true,
      message: 'Form submitted successfully',
      leadId: data[0].id,
      leadScore,
    })
  } catch (_error) {
    console.error('Unexpected error while handling the contact form')
    return json({ success: false, code: 'server', error: 'Something went wrong' }, 500)
  }
})
