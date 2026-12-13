import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Copy, Download, ShieldCheck } from "lucide-react";
import { brandColors, cssTokens, fontStack, logoFiles, typeScale, type BrandColor } from "@/lib/brandKit";

const CopyButton = ({ value }: { value: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${value}`}
      className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
};

const Swatch = ({ color }: { color: BrandColor }) => (
  <Card className="overflow-hidden border-border">
    <div className="h-24 w-full" style={{ backgroundColor: color.hex }} aria-hidden="true" />
    <CardContent className="space-y-2 p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-foreground">{color.name}</h3>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{color.role}</p>
        </div>
        <CopyButton value={color.hex} />
      </div>
      <dl className="space-y-1 text-sm text-muted-foreground">
        <div className="flex justify-between gap-4">
          <dt className="font-medium text-foreground">HEX</dt>
          <dd className="font-mono">{color.hex}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="font-medium text-foreground">RGB</dt>
          <dd className="font-mono">{color.rgb}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="font-medium text-foreground">HSL</dt>
          <dd className="font-mono">{color.hsl}</dd>
        </div>
      </dl>
      <p className="pt-1 text-sm leading-relaxed text-muted-foreground">{color.usage}</p>
    </CardContent>
  </Card>
);

const BrandKit = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="border-b border-border bg-secondary/50 py-16">
          <div className="container mx-auto px-4">
            <Badge variant="outline" className="mb-4 border-primary/30 bg-white font-mono text-xs uppercase tracking-wide text-primary">
              Brand Kit
            </Badge>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              The ImpTrax visual identity
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Colors, wordmark, typography, and usage rules for everything published under the ImpTrax name.
              Use these values exactly so every page, deck, and document stays consistent.
            </p>
          </div>
        </section>

        {/* Logo and wordmark */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-2 text-3xl font-bold text-foreground">Logo and wordmark</h2>
            <p className="mb-10 max-w-2xl text-muted-foreground">
              The emblem is always paired with the wordmark. The wordmark is set as text: Imp in Imp Blue,
              Trax in Trax Green, same weight, no space between the halves, capital I and capital T.
            </p>

            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardContent className="flex min-h-[220px] flex-wrap items-center justify-center gap-6 p-10">
                  <div className="flex items-center gap-4 rounded-xl border border-border bg-white px-6 py-5">
                    <img src="/imptrax-emblem.png" alt="ImpTrax emblem" className="h-16 w-16 object-contain" />
                    <span className="font-logo text-4xl leading-none">
                      <span className="text-[#044A6E]">Imp</span>
                      <span className="text-[#07944A]">Trax</span>
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-4 p-6">
                  <h3 className="font-semibold text-foreground">Rules</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>Keep the emblem and wordmark on a white or very light surface.</li>
                    <li>Clear space around the lockup equals the emblem width.</li>
                    <li>Never stretch, recolor, outline, or gradient the wordmark.</li>
                    <li>Minimum width: 120 px digital, 30 mm print.</li>
                    <li>On blue surfaces, place the lockup on a white plate.</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {logoFiles.map((asset) => (
                <Card key={asset.file}>
                  <CardContent className="space-y-3 p-6">
                    <h3 className="font-semibold text-foreground">{asset.name}</h3>
                    <p className="text-sm text-muted-foreground">{asset.note}</p>
                    <a
                      href={asset.file}
                      download
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      <Download className="h-4 w-4" /> Download
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Colors */}
        <section className="bg-muted/40 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-2 text-3xl font-bold text-foreground">Color palette</h2>
            <p className="mb-10 max-w-2xl text-muted-foreground">
              Two primary brand colors from the logo, one action blue, one accent green, and a neutral scale.
              Keep pages to these colors plus neutrals.
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {brandColors.map((color) => (
                <Swatch key={color.hex + color.name} color={color} />
              ))}
            </div>

            <h3 className="mb-3 mt-12 text-xl font-bold text-foreground">Design tokens</h3>
            <p className="mb-4 max-w-2xl text-sm text-muted-foreground">
              These are the CSS variables used by the site. Reference the token, not a raw hex, in components.
            </p>
            <div className="overflow-x-auto rounded-lg border border-border bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Token</th>
                    <th className="px-4 py-3 font-medium">HSL value</th>
                    <th className="px-4 py-3 font-medium">Hex</th>
                    <th className="px-4 py-3 font-medium">Preview</th>
                  </tr>
                </thead>
                <tbody>
                  {cssTokens.map((t) => (
                    <tr key={t.token} className="border-b border-border last:border-0">
                      <td className="px-4 py-2.5 font-mono text-foreground">{t.token}</td>
                      <td className="px-4 py-2.5 font-mono text-muted-foreground">{t.value}</td>
                      <td className="px-4 py-2.5 font-mono text-muted-foreground">{t.hex}</td>
                      <td className="px-4 py-2.5">
                        <span
                          className="inline-block h-6 w-12 rounded border border-border"
                          style={{ backgroundColor: t.hex }}
                          aria-label={`${t.token} swatch`}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-2 text-3xl font-bold text-foreground">Typography</h2>
            <p className="mb-8 max-w-2xl text-muted-foreground">
              The interface uses the native system sans stack for speed and readability. The wordmark uses Orbitron at
              weight 800, the closest available match to the custom ImpTrax logotype. Use it only for the wordmark.
            </p>

            <Card className="mb-8">
              <CardContent className="space-y-3 p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-foreground">Interface font stack</h3>
                  <CopyButton value={fontStack} />
                </div>
                <p className="break-words font-mono text-sm text-muted-foreground">{fontStack}</p>
                <p className="text-2xl leading-snug text-foreground">
                  The quick brown fox jumps over the lazy dog. 0123456789
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="space-y-3 p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-foreground">Logotype font</h3>
                  <CopyButton value='font-family: "Orbitron", sans-serif; font-weight: 800;' />
                </div>
                <p className="text-sm text-muted-foreground">
                  Orbitron 800 (SIL Open Font License), self-hosted. The original ImpTrax wordmark is a custom
                  logotype, and Orbitron is the approved stand-in for live text. Use only for the wordmark, never
                  for body copy.
                </p>
                <p className="font-logo text-4xl leading-none">
                  <span className="text-[#044A6E]">Imp</span>
                  <span className="text-[#07944A]">Trax</span>
                </p>
              </CardContent>
            </Card>

            <div className="overflow-x-auto rounded-lg border border-border bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Style</th>
                    <th className="px-4 py-3 font-medium">Size</th>
                    <th className="px-4 py-3 font-medium">Weight</th>
                    <th className="px-4 py-3 font-medium">Use</th>
                  </tr>
                </thead>
                <tbody>
                  {typeScale.map((row) => (
                    <tr key={row.name} className="border-b border-border last:border-0">
                      <td className="px-4 py-2.5 font-medium text-foreground">{row.name}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{row.size}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{row.weight}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{row.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Usage and accessibility */}
        <section className="bg-muted/40 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-3xl font-bold text-foreground">Usage and accessibility</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardContent className="space-y-4 p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-foreground">
                    <ShieldCheck className="h-5 w-5 text-accent" /> Contrast
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>Body text on white: use Ink. Do not use Slate Text below 16 px.</li>
                    <li>White text on Action Blue: approved for buttons and the footer.</li>
                    <li>Green on white is for accents and icons, not small body text.</li>
                    <li>Wordmark colors need a light surface. Never place Imp Blue on Action Blue.</li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="space-y-4 p-6">
                  <h3 className="font-semibold text-foreground">Interaction</h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Primary action</span>
                    <span className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">Accent action</span>
                    <span className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground">Secondary</span>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>One primary action per view.</li>
                    <li>Radius is 8 px across buttons, inputs, and cards.</li>
                    <li>Focus uses the Action Blue ring. Never remove the focus indicator.</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <p className="text-sm text-muted-foreground">
              Questions about brand usage? <Link to="/schedule-consultation" className="font-medium text-primary hover:underline">Contact the team</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BrandKit;
