import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { DualEngine } from "@/components/home/DualEngine";
import { PedigreeStrip } from "@/components/home/PedigreeStrip";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { ImageBand } from "@/components/home/ImageBand";
import { Capabilities } from "@/components/home/Capabilities";
import { ByTheNumbers } from "@/components/home/ByTheNumbers";
import { Presence } from "@/components/home/Presence";
import { Methodology } from "@/components/home/Methodology";
import { DualCTA } from "@/components/shared/DualCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <DualEngine />
      <PedigreeStrip />
      <ServicesOverview />
      <ImageBand />
      <Capabilities />
      <ByTheNumbers />
      <Presence />
      <Methodology />
      <DualCTA />
    </>
  );
}
