import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { DualCTA } from "@/components/shared/DualCTA";
import { Vision } from "@/components/manufacturing/Vision";
import { StatusTimeline } from "@/components/manufacturing/StatusTimeline";
import { Pedigree } from "@/components/manufacturing/Pedigree";
import { Partnerships } from "@/components/manufacturing/Partnerships";
import { Sustainability } from "@/components/manufacturing/Sustainability";

export const metadata: Metadata = {
  title: "Sustainable Aluminium Manufacturing",
  description:
    "RenovaTerra's vertically integrated sustainable-aluminium manufacturing venture — vision, current build status, pedigree, partnerships, and sustainability intent.",
};

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing"
        title="Sustainable Aluminium Manufacturing"
        intro="A vertically integrated aluminium venture — the second engine of a dual-engine company."
        image="/images/civil.svg"
        grade="signature"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Manufacturing", href: "/manufacturing" },
        ]}
      />
      <Vision />
      <StatusTimeline />
      <Pedigree />
      <Partnerships />
      <Sustainability />
      <DualCTA />
    </>
  );
}
