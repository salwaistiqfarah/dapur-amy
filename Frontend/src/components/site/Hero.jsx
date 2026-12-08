import { MapPin } from "lucide-react";
import { Container } from "./SectionHeading.jsx";
import { BRAND, IMAGES, OUTLET } from "@/config/site";
import { waLink, GENERAL_MESSAGE } from "@/lib/whatsapp";

export const Hero = () => (
  <section id="beranda" data-testid="hero-section" className="scroll-mt-20 bg-cream">
    <Container className="grid items-center gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
      <div className="lg:col-span-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-maroon">
          {BRAND.tagline}
        </p>
        <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
          Rasa Istimewa, Dibuat dengan Sepenuh Hati
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft md:text-lg">
          Nikmati aneka bakery dan kue tradisional pilihan dari Dapur Amy, dibuat untuk
          menemani setiap momen spesial Anda.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#menu"
            data-testid="hero-view-menu-button"
            className="inline-flex items-center justify-center rounded-lg bg-maroon px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-maroon-dark"
          >
            Lihat Menu
          </a>
          <a
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-whatsapp-button"
            className="inline-flex items-center justify-center rounded-lg border border-sky-line bg-white px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-maroon hover:text-maroon"
          >
            Pesan via WhatsApp
          </a>
        </div>
        <p className="mt-10 flex items-start gap-2 text-sm text-ink-soft">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-maroon" strokeWidth={1.75} />
          Rumbai, Pekanbaru · {OUTLET.landmark}
        </p>
      </div>
      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-xl border border-sky-line bg-mist">
          <img
            src={IMAGES.hero}
            alt="Aneka bakery dan kue di etalase"
            data-testid="hero-image"
            className="aspect-[4/3] w-full object-cover md:aspect-[16/10] lg:aspect-[5/4]"
          />
        </div>
      </div>
    </Container>
  </section>
);
