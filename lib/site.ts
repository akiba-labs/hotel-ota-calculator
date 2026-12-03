export const SITE_NAME = "Hotel OTA Commission Calculator";

export const SITE_TAGLINE =
  "See what Booking.com, Expedia, and other OTAs really cost your hotel each year, and what direct bookings would save.";

export const DISCLAIMER_SHORT = "Educational estimate only. Not financial or accounting advice.";

export const HONESTY =
  "Uses only the numbers you enter. Check your own OTA contracts for real commission rates. Not affiliated with any OTA.";

/** Live on GitHub Pages under the repo name. Not linked while the Vercel account returns 402. */
function pagesTool(name: string, label: string, path = ""): { href: string; label: string } {
  const suffix = path ? (path.startsWith("/") ? path : `/${path}`) : "/";
  return { href: `https://akiba-labs.github.io/${name}${suffix}`, label };
}

export const SIBLING_TOOLS = [
  pagesTool("house-rules-check", "House Rules Check"),
  pagesTool("japan-mynumber-card-check", "Japan My Number Card Check"),
  pagesTool("japan-hsp-points", "Japan HSP Points Calculator"),
  pagesTool("japan-pet-quarantine", "Japan Pet Quarantine Check"),
  pagesTool("japan-leaving-tax", "Japan Leaving Tax Check"),
  pagesTool("japan-disaster-prep", "Japan Disaster Prep Check"),
  pagesTool("japan-lost-item", "Japan Lost Item Check"),
  pagesTool("japan-medical-cost-cap", "Japan High-Cost Medical Expense Check"),
  pagesTool("japan-job-loss", "Japan Job Loss Check"),
  pagesTool("japan-visa-renewal", "Japan Visa Renewal Window Check"),
  pagesTool("japan-jlpt-check", "Japan JLPT Level Check"),
  pagesTool("japan-graduate-visa", "Japan Graduate Visa Check"),
  pagesTool("pitch-roast", "Pitch Roast"),
  pagesTool("fund-fix-flee", "Founder Scorecard"),
  pagesTool("japan-trip-brain", "Japan Trip Brain"),
  pagesTool("japan-tax-free-refund", "Japan Tax-Free Refund"),
  pagesTool("japan-visa-fee", "Japan Visa Fee Calculator"),
  pagesTool("japan-luggage", "Japan Luggage Check"),
  pagesTool("kyushu-travel-discount", "Kyushu Travel Discount"),
  pagesTool("japan-customs-allowance", "Japan Customs Allowance"),
  pagesTool("japan-tb-screening", "Japan TB Screening (JPETS)"),
  pagesTool("japan-dual-pricing", "Japan Dual Pricing Check"),
  pagesTool("japan-alert-decoder", "Japan Alert Decoder"),
  pagesTool("japan-pr-check", "Japan PR Guideline Check"),
  pagesTool("japan-intl-postage", "Japan International Postage 2027"),
  pagesTool("japan-reentry-check", "Japan Re-entry Deadline Check"),
  pagesTool("japan-overseas-dependents", "Japan Overseas Dependents Check"),
  pagesTool("japan-parttime-check", "Japan Part-time Work Check"),
  pagesTool("japan-driving-check", "Japan Driving Check"),
  pagesTool("saas-bill-cutter", "SaaS Bill Cutter"),
  pagesTool("ads-risk-check", "Ads Risk Check"),
  pagesTool("faceless-yt-risk-check", "Faceless YT Reality Check"),
  pagesTool("appgate-pack", "AppGate Pack", "/check"),
  pagesTool("ai-bottleneck-map", "AI Bottleneck Map"),
  pagesTool("viral-attention-map", "Viral Attention Map"),
];

/** free-agent-tools has no GitHub Pages site. Render as text, never as a link. */
export const AGENT_API_NOTE = "Agent API: coming back soon";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production.replace(/^https?:\/\//, "")}`;
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "")}`;
  return "https://hotel-ota-calculator.vercel.app";
}
