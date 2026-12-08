import { MapPin, Clock, Phone, Store } from "lucide-react";
import { Container, SectionHeading } from "./SectionHeading.jsx";
import { OUTLET, WHATSAPP_DISPLAY } from "@/config/site";
import { waLink, GENERAL_MESSAGE } from "@/lib/whatsapp";

const Row = ({ icon: Icon, label, children, id }) => (
  <div data-testid={id} className="flex gap-4 border-t border-sky-line py-5">
    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-maroon" strokeWidth={1.5} />
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">{label}</p>
      <div className="mt-1.5 text-[15px] leading-relaxed text-ink">{children}</div>
    </div>
  </div>
);

export const Outlet = () => (
  <section id="outlet" data-testid="outlet-section" className="scroll-mt-20 bg-white py-16 md:py-24">
    <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <SectionHeading eyebrow="Outlet" title="Kunjungi Outlet Kami" description={OUTLET.name} />
        <div className="mt-8">
          <Row icon={MapPin} label="Alamat" id="outlet-address">
            {OUTLET.address}
            <span className="block text-sm text-ink-soft">{OUTLET.landmark}</span>
          </Row>
          <Row icon={Clock} label="Jam operasional" id="outlet-hours">{OUTLET.hours}</Row>
          <Row icon={Phone} label="Kontak WhatsApp" id="outlet-contact">{WHATSAPP_DISPLAY}</Row>
          <Row icon={Store} label="Layanan" id="outlet-services">{OUTLET.services.join(" · ")}</Row>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={OUTLET.mapsUrl} target="_blank" rel="noopener noreferrer" data-testid="outlet-maps-button" className="inline-flex items-center justify-center rounded-lg bg-maroon px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-maroon-dark">
            Buka Google Maps
          </a>
          <a href={waLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" data-testid="outlet-whatsapp-button" className="inline-flex items-center justify-center rounded-lg border border-sky-line px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-maroon hover:text-maroon">
            Hubungi via WhatsApp
          </a>
        </div>
      </div>
      <div className="min-h-[320px] overflow-hidden rounded-xl border border-sky-line bg-mist">
        <iframe
          title="Lokasi Dapur Amy"
          data-testid="outlet-map-embed"
          src={`https://www.google.com/maps?q=${encodeURIComponent(OUTLET.address)}&output=embed`}
          className="h-full min-h-[320px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </Container>
  </section>
);
