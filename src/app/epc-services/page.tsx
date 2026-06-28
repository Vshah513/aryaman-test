import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { DualCTA } from "@/components/shared/DualCTA";
import { Intro } from "@/components/services/Intro";
import { VerticalsExplorer } from "@/components/services/VerticalsExplorer";
import { DeliveryModel } from "@/components/services/DeliveryModel";
import { SectorsMatrix } from "@/components/services/SectorsMatrix";

export const metadata: Metadata = {
  title: "EPC Services",
  description:
    "Turnkey EPC across the infrastructure spectrum — power, water, renewables, rail, smart infrastructure, civil & industrial, oil & gas, and international delivery.",
};

export default function EpcServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="EPC Services"
        intro="Turnkey engineering, procurement, and construction across the infrastructure spectrum."
        image="/images/towers.svg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "EPC Services", href: "/epc-services" },
        ]}
      />
      <Intro />
      <VerticalsExplorer />
      <DeliveryModel />
      <SectorsMatrix />
      <DualCTA />
    </>
  );
}
