/**
 * EPC verticals — single source of truth (nav/footer/home read a subset;
 * the Services explorer reads the full record). Descriptions + capability
 * bullets are DRAFTED capability statements from the brief — fact-check before
 * launch. Images are placeholder duotone art, swapped for real photography later.
 */

export type EpcVertical = {
  id: string;
  label: string;
  href: string;
  blurb: string;
  description: string;
  capabilities: string[];
  image: string;
};

export const epcVerticals: EpcVertical[] = [
  {
    id: "power",
    label: "Power (Transmission & Substations)",
    href: "/epc-services#power",
    blurb: "HV transmission lines, substations, and electrical & telecom infrastructure.",
    description:
      "High-voltage transmission lines, substations, and the electrical and telecom infrastructure that carries power across regions.",
    capabilities: [
      "HV transmission lines & towers",
      "Substations (AIS / GIS)",
      "Electrical & telecom infrastructure",
      "Grid interconnection works",
    ],
    image: "/images/photos/substation.jpg",
  },
  {
    id: "water",
    label: "Water & Wastewater Management",
    href: "/epc-services#water",
    blurb: "Water infrastructure engineered for access, quality, and efficiency.",
    description:
      "Water and wastewater infrastructure engineered for access, quality, and efficiency across municipal and industrial needs.",
    capabilities: [
      "Water supply & distribution networks",
      "Treatment & pumping infrastructure",
      "Wastewater & sewage systems",
      "Efficiency & reuse",
    ],
    image: "/images/photos/water.jpg",
  },
  {
    id: "renewable",
    label: "Renewable Energy",
    href: "/epc-services#renewable",
    blurb: "Solar, hybrid, and emerging clean-power systems for decarbonized supply.",
    description:
      "Solar, hybrid, and emerging clean-power systems engineered to move supply toward decarbonization.",
    capabilities: [
      "Utility & rooftop solar",
      "Hybrid power systems",
      "Balance-of-plant & evacuation",
      "Decarbonization-focused design",
    ],
    image: "/images/photos/solar.jpg",
  },
  {
    id: "railway",
    label: "Railway Infrastructure",
    href: "/epc-services#railway",
    blurb: "Electrification and allied works to modernize India's rail network.",
    description:
      "Railway electrification and the allied infrastructure that modernizes India's rail network.",
    capabilities: [
      "Overhead electrification (OHE)",
      "Signalling & telecom interfaces",
      "Allied civil works",
      "Network modernization",
    ],
    image: "/images/photos/railway.jpg",
  },
  {
    id: "smart",
    label: "Smart Infrastructure",
    href: "/epc-services#smart",
    blurb: "Digital transformation of urban systems — surveillance, traffic, utilities.",
    description:
      "Digital transformation of urban environments — surveillance, traffic, and utility systems integrated into smarter infrastructure.",
    capabilities: [
      "Surveillance & safe-city systems",
      "Intelligent traffic management",
      "Smart utilities & metering",
      "Command & control integration",
    ],
    image: "/images/photos/smart.jpg",
  },
  {
    id: "civil",
    label: "Civil & Industrial",
    href: "/epc-services#civil",
    blurb: "Civil and industrial construction across the infrastructure spectrum.",
    description:
      "Civil and industrial construction across the infrastructure spectrum — foundations, structures, and facilities.",
    capabilities: [
      "Industrial structures & facilities",
      "Foundations & civil works",
      "Site development",
      "Structural execution",
    ],
    image: "/images/photos/civil.jpg",
  },
  {
    id: "oil-gas",
    label: "Oil & Gas",
    href: "/epc-services#oil-gas",
    blurb: "Engineering and construction for oil & gas infrastructure.",
    description:
      "Engineering and construction for oil & gas infrastructure, delivered to sector standards.",
    capabilities: [
      "Pipeline & terminal works",
      "Plant & facility construction",
      "Mechanical & piping",
      "Safety-critical execution",
    ],
    image: "/images/photos/oil-gas.jpg",
  },
  {
    id: "international",
    label: "International EPC",
    href: "/epc-services#international",
    blurb: "Delivery in emerging regions, tailored to local socio-economic context.",
    description:
      "EPC delivery in emerging and underdeveloped regions, tailored to local socio-economic context.",
    capabilities: [
      "Emerging-market delivery",
      "Local-context engineering",
      "Capacity-aware execution",
      "Partnership-led models",
    ],
    image: "/images/photos/international.jpg",
  },
];
