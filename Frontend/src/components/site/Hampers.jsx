import { Container, SectionHeading } from "./SectionHeading.jsx";
import { IMAGES } from "@/config/site";
import { waLink } from "@/lib/whatsapp";

export const Hampers = ({ onViewHampers }) => (
  <section id="hampers" data-testid="hampers-section" className="scroll-mt-20 bg-white py-16 md:py-24">
    <Container>
      <div className="grid overflow-hidden rounded-xl border border-sky-line lg:grid-cols-2">
        <div className="bg-mist">
          <img
            src={IMAGES.hampers}
            alt="Hampers dan bingkisan"
            loading="lazy"
            data-testid="hampers-image"
            className="aspect-[4/3] h-full w-full object-cover lg:aspect-[5/4]"
          />
        </div>
        <div className="flex flex-col justify-center bg-cream p-8 sm:p-12 lg:p-16">
          <SectionHeading
            eyebrow="Hampers"
            title="Hampers untuk Momen Spesial"
            description="Berikan pilihan bingkisan istimewa untuk keluarga, sahabat, dan orang tersayang."
          />
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Isi dan pilihan paket dapat disesuaikan — tanyakan langsung kepada kami melalui WhatsApp.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onViewHampers}
              data-testid="hampers-view-button"
              className="inline-flex items-center justify-center rounded-lg bg-maroon px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-maroon-dark"
            >
              Lihat Pilihan Hampers
            </button>
            <a
              href={waLink("Halo Dapur Amy, saya ingin bertanya tentang pilihan hampers.")}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hampers-whatsapp-button"
              className="inline-flex items-center justify-center rounded-lg border border-sky-line bg-white px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-maroon hover:text-maroon"
            >
              Tanya Hampers
            </a>
          </div>
        </div>
      </div>
    </Container>
  </section>
);
