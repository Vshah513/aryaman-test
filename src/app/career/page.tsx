import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { ValueProp } from "@/components/career/ValueProp";
import { CareerAreas } from "@/components/career/CareerAreas";
import { ApplicationForm } from "@/components/career/ApplicationForm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join RenovaTerra — a growing EPC and sustainable-aluminium manufacturing team. Open applications across engineering, project execution, quality, manufacturing, procurement, and more.",
};

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join Us"
        intro="We're building a team to engineer India's infrastructure — and a more sustainable future."
        image="/images/smart.svg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Career", href: "/career" },
        ]}
      />
      <ValueProp />
      <CareerAreas />
      <ApplicationForm />
    </>
  );
}
