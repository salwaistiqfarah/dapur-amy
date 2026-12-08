import { Check } from "lucide-react";
import { Container, SectionHeading } from "./SectionHeading";
import { IMAGES, OUTLET } from "@/config/site";

const POINTS = [
  { title: "Pilihan bakery dan kue tradisional", text: "Aneka kue, brownies, bolu, camilan, dan oleh-oleh khas Pekanbaru." },
  { title: "Cocok untuk acara keluarga dan momen spesial", text: "Untuk sajian di rumah, arisan, acara kantor, maupun buah tangan." },
  { title: "Tersedia pilihan hampers", text: "Bingkisan untuk keluarga, sahabat, dan kerabat." },
  { title: "Pemesanan praktis", text: "Pesan via WhatsApp, ambil di outlet atau diantar. Tersedia pembayaran kartu debit." },
];

export const About = () => (
  <section id="tentang-kami" data-testid="about-section" className="scroll-mt-20 bg-cream py-16 md:py-24">
    <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="order-2 lg:order-1 lg:col-span-5">
        <div className="overflow-hidden rounded-xl border border-sky-line bg-mist">
          <img src={IMAGES.about} alt="Roti hangat Dapur Amy" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        </div>
      </div>
      <div className="order-1 lg:order-2 lg:col-span-7">
        <SectionHeading
          eyebrow="Tentang Kami"
          title="Mengapa Memilih Dapur Amy"
          description={`Dapur Amy adalah bakery dan toko kue tradisional di Rumbai, Pekanbaru, ${OUTLET.landmark.charAt(0).toLowerCase() + OUTLET.landmark.slice(1)}. Buka setiap hari, ${OUTLET.hours.replace("Senin–Minggu, ", "")}.`}
        />
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <li key={p.title} data-testid={`about-point-${i}`} className="border-t border-sky-line pt-5">
              <Check className="h-5 w-5 text-maroon" strokeWidth={2} />
              <h3 className="mt-3 text-base font-medium text-ink">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
);
