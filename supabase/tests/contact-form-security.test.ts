import { expect, test } from 'bun:test';
import { config } from 'dotenv';

config({ quiet: true });

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;
const headers = {
  apikey: key!,
  Authorization: `Bearer ${key}`,
  'Content-Type': 'application/json',
};

// Every request below is one the server must refuse, so nothing is ever stored.

test('the form refuses a submission that only claims to be verified', async () => {
  const response = await fetch(`${url}/functions/v1/submit-contact-form`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ captchaVerified: true }),
  });
  expect(response.status).toBe(400);
  expect((await response.json()).code).toBe('captcha');
});

test('the form refuses a wrong answer to a real challenge', async () => {
  const challenge = await (await fetch(`${url}/functions/v1/submit-contact-form`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ action: 'challenge' }),
  })).json();
  expect(challenge.grid).toHaveLength(16);
  const wrong = challenge.grid
    .map((color: string, index: number) => (color === challenge.targetColor ? -1 : index))
    .filter((index: number) => index >= 0);
  const response = await fetch(`${url}/functions/v1/submit-contact-form`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ captchaToken: challenge.token, captchaSelection: wrong }),
  });
  expect(response.status).toBe(400);
  expect((await response.json()).code).toBe('captcha');
});

test('visitors who are not signed in cannot add lead history entries', async () => {
  const response = await fetch(`${url}/rest/v1/rpc/log_lead_change`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      p_lead_id: '00000000-0000-0000-0000-000000000000',
      p_operation_type: 'TEST',
    }),
  });
  expect(response.ok).toBe(false);
  expect([401, 403, 404]).toContain(response.status);
});
