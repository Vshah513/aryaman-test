/**
 * Career-page content. DRAFTED prose — fact-check before launch. Honesty:
 * framed as a growing team / open applications; no fabricated role counts.
 */

export const careerIntro =
  "We're a growing team, always on the lookout for skilled, forward-thinking people who want to build a greener, smarter future. Whether you're a seasoned expert or just starting out, we'd like to hear from you.";

export const careerAudience =
  "For technical experts, field engineers, project managers, and fresh graduates.";

export const valueProps = [
  { title: "Meaningful work", body: "Infrastructure and sustainability projects that shape India's future." },
  { title: "Transparent culture", body: "An ethical, transparent workplace where engineers do their best work." },
  { title: "Learn from leaders", body: "Growth alongside industry leaders with deep sector experience." },
  { title: "Equal opportunity", body: "Diversity, inclusion, and equal-opportunity hiring — by principle." },
];

export type CareerArea = { title: string; note?: string };

export const careerAreas: CareerArea[] = [
  { title: "Engineering & Design", note: "Electrical, Civil, Mechanical" },
  { title: "Project Execution & Site Management" },
  { title: "Quality Control & Safety" },
  { title: "Manufacturing Operations" },
  { title: "Procurement & SCM" },
  { title: "Marketing & Sales" },
  { title: "Support & Administration" },
];

export const roleOptions = careerAreas.map((a) => ({ value: a.title, label: a.title }));
