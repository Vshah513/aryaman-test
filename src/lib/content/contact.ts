/**
 * Contact-page content. Address/phone/email come from site.ts (the Master
 * Context facts). Map uses Google's keyless `output=embed` iframe — no API key.
 */

export const inquiryTypes = [
  { value: "client", label: "Client enquiry" },
  { value: "investor", label: "Investor relations" },
  { value: "partner", label: "Partnership / OEM" },
  { value: "careers", label: "Careers" },
];

const mapQuery = "Mani Casadona, New Town, Action Area IIF/04, Kolkata 700161";

export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`;
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
