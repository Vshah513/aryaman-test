import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { DualCTA } from "@/components/shared/DualCTA";
import { Narrative } from "@/components/about/Narrative";
import { Pedigree } from "@/components/about/Pedigree";
import { Presence } from "@/components/about/Presence";
import { VisionMission } from "@/components/about/VisionMission";
import { CoreValues } from "@/components/about/CoreValues";
import { Funding } from "@/components/about/Funding";
import { aboutIntro } from "@/lib/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "RenovaTerra Engineers — a DPIIT-recognised, MSME-registered EPC and sustainable-aluminium manufacturing company. Leadership pedigree, presence, vision, and funding.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Who We Are"
        intro={aboutIntro}
        image="/images/towers.svg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />
      <Narrative />
      <Pedigree />
      <Presence />
      <VisionMission />
      <CoreValues />
      <Funding />
      <DualCTA />
    </>
  );
}
