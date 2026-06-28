/**
 * About-page content. Brand FACTS come from the Master Context. Prose below
 * (narrative, framing lines, value descriptions) is DRAFTED — fact-check before
 * launch. No fabricated projects/clients/revenue; no named individuals invented;
 * no third-party logos.
 */

export const aboutIntro =
  "A DPIIT-recognised, MSME-registered EPC and sustainable-aluminium manufacturing company — built on deep experience, with a clear plan and real momentum.";

export const narrative = [
  "RenovaTerra Engineers is a professionally driven EPC and manufacturing company headquartered in Kolkata, West Bengal, with operations across Delhi, Mumbai, Hyderabad, and Chennai, and a strategic focus on emerging international markets.",
  "Though incorporated in 2025, our leadership team comprises seasoned professionals who have worked across power, energy, water, and infrastructure — and our advisory panel brings deep roots in India's aluminium ecosystem.",
  "We run two engines: turnkey EPC delivery across the infrastructure spectrum, and a vertically integrated sustainable-aluminium manufacturing venture. Our promoters also carry deep roots in India's agri-business sector.",
  "This foundation of practical know-how and industry trust is what we build on — the proof is in the people and the plan, not an inflated track record.",
];

export type PedigreeGroup = { key: string; title: string; framing: string; orgs: string[] };

/** Career history of leadership & advisory team — text wordmarks we control,
 *  NOT partnerships/endorsements. Structured so named bios (name/title/photo)
 *  can be added per group later without reshaping the layout. */
export const pedigreeGroups: PedigreeGroup[] = [
  {
    key: "leadership",
    title: "Leadership",
    framing:
      "Seasoned professionals with experience across power, energy, and infrastructure.",
    orgs: ["PGCIL", "NTPC", "Adani", "KEC", "TATA"],
  },
  {
    key: "advisory",
    title: "Advisory panel",
    framing:
      "Advisors with experience across India's aluminium ecosystem — primary and secondary metal producers.",
    orgs: ["NALCO", "Hindalco"],
  },
];

export const promoterRoots =
  "Promoters also carry deep roots in India's agri-business sector.";

export const currentStatus =
  "Land acquisition is complete and boundary infrastructure developed. We are actively progressing toward the construction phase, with technology and OEM partnerships formalized.";

export const vision =
  "To become a trusted global infrastructure partner — known for excellence in execution, green innovation, and socially responsible growth.";

export const mission =
  "To deliver transformational solutions that integrate technology, sustainability, and community impact across India and emerging economies.";

export type CoreValue = { index: string; title: string; body: string; icon: "spark" | "shield" | "leaf" | "gauge" };

export const coreValues: CoreValue[] = [
  { index: "01", title: "Innovation with Impact", body: "Practical engineering applied where it moves the needle.", icon: "spark" },
  { index: "02", title: "Integrity & Transparency", body: "Straight dealing and clear communication with clients, partners, and investors.", icon: "shield" },
  { index: "03", title: "Safety & Sustainability", body: "Safety built into every site; sustainability built into every decision.", icon: "leaf" },
  { index: "04", title: "Speed with Quality", body: "Disciplined delivery — on schedule, to standard, without cutting corners.", icon: "gauge" },
];

export type FundingPoint = { title: string; body: string };

/** Qualitative only — honest hedging, no invented figures. */
export const fundingPoints: FundingPoint[] = [
  { title: "Promoter equity", body: "Anchored by a foundation of promoter equity committed to the venture." },
  { title: "Institutional interest", body: "Active interest from financial institutions, with initial discussions underway." },
  { title: "Technology & OEM tie-ups", body: "Partnerships formalized for critical manufacturing and EPC components." },
];
