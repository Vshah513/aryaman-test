/**
 * Homepage content. Brand FACTS come from the Master Context; the prose below
 * (capability/methodology descriptions) is DRAFTED copy — fact-check before
 * launch. No fabricated projects/clients/revenue anywhere.
 */

/** Career history of leadership & advisory team — NOT partnerships/endorsements. */
export const pedigreeOrgs = ["PGCIL", "NTPC", "Adani", "KEC", "TATA", "NALCO", "Hindalco"];

export const capabilities = [
  {
    index: "01",
    title: "Diverse Expertise",
    body: "Multi-sector EPC capability spanning power, water, renewables, rail, and smart infrastructure.",
  },
  {
    index: "02",
    title: "Sustainability-Driven",
    body: "Green-aluminium ambition and renewable-energy delivery at the core of how we build.",
  },
  {
    index: "03",
    title: "Technological Excellence",
    body: "Modern engineering, digital methods, and OEM-backed technology partnerships.",
  },
  {
    index: "04",
    title: "Future-Ready Approach",
    body: "Built for India's development goals and the needs of emerging international markets.",
  },
];

export const methodologySteps = [
  { index: "01", title: "Engineer", body: "Design and detailed engineering grounded in constructability and safety." },
  { index: "02", title: "Procure", body: "Disciplined sourcing through formalized OEM and technology partnerships." },
  { index: "03", title: "Construct", body: "Execution managed to standard, on schedule, with HSE built in." },
  { index: "04", title: "Commission", body: "Testing, handover, and dependable performance from day one." },
];

export type PresenceLocation = {
  city: string;
  role: "Registered Office" | "Operational Base";
  coord: string;
  /** Pin position within the 360×440 stylized-map viewBox. */
  x: number;
  y: number;
};

export const presenceLocations: PresenceLocation[] = [
  { city: "Kolkata", role: "Registered Office", coord: "22.57°N 88.36°E", x: 246, y: 206 },
  { city: "Delhi", role: "Operational Base", coord: "28.61°N 77.21°E", x: 150, y: 120 },
  { city: "Mumbai", role: "Operational Base", coord: "19.08°N 72.88°E", x: 106, y: 262 },
  { city: "Hyderabad", role: "Operational Base", coord: "17.39°N 78.49°E", x: 166, y: 292 },
  { city: "Chennai", role: "Operational Base", coord: "13.08°N 80.27°E", x: 192, y: 346 },
];

/** Stylized (not-to-scale) India silhouette path for the 360×440 viewBox. */
export const indiaPath =
  "M150 35 C175 28 196 44 202 70 C232 70 272 96 296 132 C302 152 282 166 263 176 " +
  "C259 206 241 250 223 291 C211 331 201 360 189 396 C183 411 173 419 166 405 " +
  "C151 376 136 346 121 316 C106 291 92 261 88 231 C84 201 79 181 93 166 " +
  "C72 159 56 166 61 149 C81 131 96 121 111 101 C121 81 131 56 150 35 Z";
