import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { GetInTouch } from "@/components/contact/GetInTouch";
import { MapEmbed } from "@/components/contact/MapEmbed";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with RenovaTerra Engineers — head office in New Town, Kolkata; project offices in Delhi, Mumbai, Hyderabad, and Chennai. Call, email, or WhatsApp us.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Us"
        intro="Whether you're a client, investor, partner, or future teammate — here's how to reach us."
        image="/images/international.svg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />
      <GetInTouch />
      <MapEmbed />
    </>
  );
}
