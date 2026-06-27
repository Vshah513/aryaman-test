/**
 * Single source of truth for site-wide content reused across every page.
 * Content lives in code (no CMS) — edit here, not in component markup.
 */

export const site = {
  name: "RenovaTerra",
  legalName: "RenovaTerra Engineers Pvt. Ltd.",
  tagline: "Engineering Tomorrow, Delivering Today.",
  copyrightYear: 2026,
  blurb:
    "A DPIIT-recognised, MSME-registered EPC company delivering infrastructure across Railway Electrification, Power, Renewable Energy, Smart Infrastructure, Civil & Industrial, and Oil & Gas — alongside a vertically integrated sustainable aluminium manufacturing arm.",

  // Contact
  phone: "+91 8981005895",
  phoneHref: "tel:+918981005895",
  whatsappHref: "https://wa.me/918981005895",
  email: "info@renovaterra.co.in",
  emailHref: "mailto:info@renovaterra.co.in",

  // Address
  headOffice:
    "Room No. 7, Unit 2ES2, 2nd floor, Mani Casadona, New Town, Action Area, IIF/04, Street no. 372, North 24 Parganas, West Bengal, 700161, INDIA",
  registeredCity: "Kolkata, West Bengal",
  projectOffices: ["Delhi", "Mumbai", "Hyderabad", "Chennai"],

  // Trust signals
  registrations: ["DPIIT-recognised", "MSME-registered", "Incorporated 2025"],

  // Social — NOTE: placeholder URL, confirm the real LinkedIn handle.
  linkedin: "https://www.linkedin.com/company/renovaterra",
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "EPC Services", href: "/epc-services" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

/**
 * EPC verticals. NOTE: the live site shows 6; the footer implies Civil &
 * Industrial and Oil & Gas too. Listing all 8 here pending client confirmation
 * of the canonical set (flagged in the plan).
 */
export const services: NavItem[] = [
  { label: "Power (Transmission & Substations)", href: "/epc-services#power" },
  { label: "Water & Wastewater Management", href: "/epc-services#water" },
  { label: "Renewable Energy", href: "/epc-services#renewable" },
  { label: "Railway Infrastructure", href: "/epc-services#railway" },
  { label: "Smart Infrastructure", href: "/epc-services#smart" },
  { label: "Civil & Industrial", href: "/epc-services#civil" },
  { label: "Oil & Gas", href: "/epc-services#oil-gas" },
  { label: "International EPC", href: "/epc-services#international" },
];

export const quickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "EPC Services", href: "/epc-services" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];
