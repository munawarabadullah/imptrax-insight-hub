export interface BrandColor {
  name: string;
  role: string;
  hex: string;
  rgb: string;
  hsl: string;
  usage: string;
  onLight: boolean;
}

export const brandColors: BrandColor[] = [
  {
    name: "Imp Blue",
    role: "Wordmark, Primary 1",
    hex: "#044A6E",
    rgb: "4, 74, 110",
    hsl: "199, 93%, 22%",
    usage: "The Imp half of the wordmark, deep brand ink, headings on light plates.",
    onLight: true,
  },
  {
    name: "Trax Green",
    role: "Wordmark, Primary 2",
    hex: "#07944A",
    rgb: "7, 148, 74",
    hsl: "148, 91%, 30%",
    usage: "The Trax half of the wordmark, accent highlights, success states.",
    onLight: true,
  },
  {
    name: "Action Blue",
    role: "Primary action",
    hex: "#004CA8",
    rgb: "0, 76, 168",
    hsl: "213, 100%, 33%",
    usage: "Primary buttons, links, active navigation, focus rings.",
    onLight: true,
  },
  {
    name: "Accent Green",
    role: "Accent action",
    hex: "#12873D",
    rgb: "18, 135, 61",
    hsl: "142, 76%, 30%",
    usage: "Secondary buttons, positive metrics, check marks.",
    onLight: true,
  },
  {
    name: "Soft Blue",
    role: "Secondary surface",
    hex: "#EAEFF6",
    rgb: "234, 239, 246",
    hsl: "213, 40%, 94%",
    usage: "Cards, badges, quiet section backgrounds.",
    onLight: true,
  },
  {
    name: "Mist",
    role: "Muted surface",
    hex: "#F3F3F7",
    rgb: "243, 243, 247",
    hsl: "240, 20%, 96%",
    usage: "Alternating section bands and table stripes.",
    onLight: true,
  },
  {
    name: "Ink",
    role: "Foreground",
    hex: "#18181B",
    rgb: "24, 24, 27",
    hsl: "240, 6%, 10%",
    usage: "Body text and headings on light backgrounds.",
    onLight: true,
  },
  {
    name: "Slate Text",
    role: "Muted foreground",
    hex: "#5C5C66",
    rgb: "92, 92, 102",
    hsl: "240, 5%, 38%",
    usage: "Secondary text, captions, helper copy.",
    onLight: true,
  },
  {
    name: "Hairline",
    role: "Border",
    hex: "#E4E4E7",
    rgb: "228, 228, 231",
    hsl: "240, 6%, 90%",
    usage: "Borders, dividers, input outlines.",
    onLight: true,
  },
  {
    name: "White",
    role: "Background",
    hex: "#FFFFFF",
    rgb: "255, 255, 255",
    hsl: "0, 0%, 100%",
    usage: "Page background and cards.",
    onLight: true,
  },
];

export const cssTokens = [
  { token: "--primary", value: "213 100% 33%", hex: "#004CA8" },
  { token: "--primary-foreground", value: "0 0% 100%", hex: "#FFFFFF" },
  { token: "--accent", value: "142 76% 30%", hex: "#12873D" },
  { token: "--accent-foreground", value: "0 0% 100%", hex: "#FFFFFF" },
  { token: "--secondary", value: "213 40% 94%", hex: "#EAEFF6" },
  { token: "--secondary-foreground", value: "213 100% 33%", hex: "#004CA8" },
  { token: "--muted", value: "240 20% 96%", hex: "#F3F3F7" },
  { token: "--muted-foreground", value: "240 5% 38%", hex: "#5C5C66" },
  { token: "--foreground", value: "240 6% 10%", hex: "#18181B" },
  { token: "--background", value: "0 0% 100%", hex: "#FFFFFF" },
  { token: "--border", value: "240 6% 90%", hex: "#E4E4E7" },
  { token: "--ring", value: "213 100% 33%", hex: "#004CA8" },
];

export const typeScale = [
  { name: "Display", size: "48 to 60 px", weight: "700", usage: "Page heroes" },
  { name: "Heading 1", size: "36 to 40 px", weight: "700", usage: "Page titles" },
  { name: "Heading 2", size: "30 to 32 px", weight: "700", usage: "Section titles" },
  { name: "Heading 3", size: "22 to 24 px", weight: "600", usage: "Card and subsection titles" },
  { name: "Body", size: "16 to 18 px", weight: "400", usage: "Paragraphs and interface copy" },
  { name: "Small", size: "14 px", weight: "400", usage: "Captions and metadata" },
];

export const fontStack =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export const logoFiles = [
  { name: "Emblem (PNG)", file: "/imptrax-emblem.png", note: "Square emblem, used for icons and favicons." },
  { name: "Header lockup (PNG)", file: "/ImpTrax-Header-Logo.png", note: "Full horizontal lockup for the site header." },
  { name: "Footer lockup (PNG)", file: "/ImpTrax-Footer-Logo.png", note: "Horizontal lockup prepared for dark surfaces." },
];
