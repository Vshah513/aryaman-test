/**
 * Manufacturing-page content. Honest stage framing only — land acquired and
 * progressing to construction; partnerships at their true (formalized) stage;
 * sustainability as STATED INTENT, with no certifications claimed that aren't
 * held. Drafted prose — fact-check before launch.
 */

export const manufacturingVision = [
  "RenovaTerra's manufacturing engine is a vertically integrated sustainable-aluminium venture — the second half of a dual-engine company.",
  "It complements our EPC arm: one company engineering infrastructure and producing the materials that infrastructure depends on, with control and accountability across the chain.",
];

export type MilestoneState = "done" | "active" | "planned";
export type Milestone = { title: string; detail: string; state: MilestoneState };

export const statusMilestones: Milestone[] = [
  { title: "Land acquisition", detail: "Complete.", state: "done" },
  { title: "Boundary infrastructure", detail: "Developed.", state: "done" },
  { title: "Technology & OEM tie-ups", detail: "Formalized for critical components.", state: "done" },
  { title: "Construction", detail: "Actively progressing.", state: "active" },
  { title: "Commissioning", detail: "Planned.", state: "planned" },
];

export const techPartnerships = [
  { title: "Technology tie-ups", body: "Formalized partnerships for critical manufacturing technology." },
  { title: "OEM partnerships", body: "OEM tie-ups for critical manufacturing and EPC components." },
  { title: "Integrated supply", body: "Vertical integration linking manufacturing to EPC delivery." },
];

export const sustainabilityPoints = [
  { title: "Green-aluminium intent", body: "Building toward lower-carbon aluminium production as a core design intent." },
  { title: "Decarbonization", body: "Aligned with the decarbonization our renewable-energy EPC work supports." },
  { title: "Responsible operations", body: "Sustainability and safety designed into operations from the outset." },
];
