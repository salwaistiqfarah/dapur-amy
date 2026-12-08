import { Quote } from "lucide-react";
import { Container, SectionHeading } from "./SectionHeading";
import { TESTIMONIALS } from "@/config/site";
import { waLink } from "@/lib/whatsapp";

const Card = ({ t }) => {
  const empty = !t.quote;
  return (
    <figure
      data-testid={`testimonial-card-${t.id}`}
      className={`flex h-full flex-col rounded-xl border bg-white p-7 ${empty ? "border-dashed border-sky-line" : "border-sky-line"}`}
    >
      <Quote className="h-6 w-6 text-maroon/70" strokeWidth={1.5} />
      <blockquote className={`mt-5 grow text-[15px] leading-relaxed ${empty ? "italic text-ink-soft/80" : "text-ink"}`}>
        {empty ? "Ruang untuk testimoni pelanggan Dapur Amy." : t.quote}
      </blockquote>
      <figcaption className="mt-6 border-t border-mist pt-4 text-sm font-medium text-ink-soft">
        {empty ? "Segera hadir" : t.name}
      </figcaption>
    </figure>
  );
};

export const Testimonials = () => (
  <section id="testimoni" data-testid="testimonials-section" className="scroll-mt-20 bg-cream py-16 md:py-24">
    <Container>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Testimoni"
          title="Kata Pelanggan"
          description="Pengalaman pelanggan bersama Dapur Amy akan kami tampilkan di sini."
        />
        <a
          href={waLink("Halo Dapur Amy, saya ingin berbagi testimoni:")}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="testimonial-share-button"
          className="inline-flex shrink-0 items-center justify-center rounded-lg border border-sky-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-maroon hover:text-maroon"
        >
          Bagikan Pengalaman Anda
        </a>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-7">
        {TESTIMONIALS.map((t) => (
          <Card key={t.id} t={t} />
        ))}
      </div>
    </Container>
  </section>
);
