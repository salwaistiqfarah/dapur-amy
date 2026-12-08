import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container, SectionHeading } from "./SectionHeading.jsx";
import { FAQS } from "@/config/site";

export const Faq = () => (
  <section id="faq" data-testid="faq-section" className="scroll-mt-20 bg-cream py-16 md:py-24">
    <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <SectionHeading eyebrow="FAQ" title="Pertanyaan yang Sering Diajukan" />
      </div>
      <Accordion type="single" collapsible className="lg:col-span-8" data-testid="faq-accordion">
        {FAQS.map((f, i) => (
          <AccordionItem key={f.q} value={`item-${i}`} className="border-b border-sky-line">
            <AccordionTrigger data-testid={`faq-trigger-${i}`} className="py-5 text-left text-base font-medium text-ink hover:text-maroon hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent data-testid={`faq-content-${i}`} className="pb-5 text-[15px] leading-relaxed text-ink-soft">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Container>
  </section>
);
