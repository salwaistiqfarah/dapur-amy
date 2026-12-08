import { Croissant, CalendarHeart, Gift, MessageCircle } from "lucide-react";
import { Container } from "./SectionHeading";

const ITEMS = [
  { icon: Croissant, title: "Bakery & kue tradisional", text: "Pilihan roti, brownies, bolu, dan kue tradisional." },
  { icon: CalendarHeart, title: "Cocok untuk berbagai momen", text: "Untuk camilan harian hingga acara keluarga." },
  { icon: Gift, title: "Hampers & bingkisan", text: "Pilihan bingkisan untuk orang tersayang." },
  { icon: MessageCircle, title: "Pesan via WhatsApp", text: "Pemesanan mudah, takeout atau delivery." },
];

export const TrustStrip = () => (
  <section data-testid="trust-section" className="border-y border-sky-line bg-white">
    <Container className="grid grid-cols-1 gap-y-8 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-sky-line">
      {ITEMS.map(({ icon: Icon, title, text }, i) => (
        <div key={title} data-testid={`trust-item-${i}`} className="flex gap-4 lg:px-8 lg:first:pl-0">
          <Icon className="mt-0.5 h-6 w-6 shrink-0 text-maroon" strokeWidth={1.5} />
          <div>
            <h3 className="text-[15px] font-medium text-ink">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
          </div>
        </div>
      ))}
    </Container>
  </section>
);
