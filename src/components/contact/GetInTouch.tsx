import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCard } from "./ContactCard";
import { EnquiryForm } from "./EnquiryForm";

/** Contact card + enquiry form, side by side (stacks on mobile). */
export function GetInTouch() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="01" label="Get in touch" title="Let's start a conversation." />
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-5">
            <ContactCard />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-7">
            <EnquiryForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
