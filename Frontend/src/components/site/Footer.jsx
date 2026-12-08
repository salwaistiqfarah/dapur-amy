import { Container } from "./SectionHeading.jsx";
import { BRAND, NAV_LINKS, OUTLET, SOCIALS, WHATSAPP_DISPLAY } from "@/config/site";
import { waLink, GENERAL_MESSAGE } from "@/lib/whatsapp";

const Heading = ({ children }) => (
  <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-white/60">{children}</h3>
);

export const Footer = () => {
  const socials = SOCIALS.filter((s) => s.url);
  return (
    <footer data-testid="site-footer" className="bg-maroon-dark text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          <p className="text-lg font-semibold">{BRAND.name}</p>
          <p className="mt-1 text-sm text-white/70">{BRAND.tagline}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{BRAND.description}</p>
        </div>
        <div className="lg:col-span-2">
          <Heading>Navigasi</Heading>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} data-testid={`footer-link-${l.href.slice(1)}`} className="text-sm text-white/85 transition-colors hover:text-white">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <Heading>Kontak</Heading>
          <a href={waLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp-link" className="mt-4 block text-sm text-white/85 transition-colors hover:text-white">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          {socials.length > 0 && (
            <div className="mt-4 flex gap-4">
              {socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" data-testid={`footer-social-${s.label.toLowerCase()}`} className="text-sm text-white/85 hover:text-white">{s.label}</a>
              ))}
            </div>
          )}
        </div>
        <div className="lg:col-span-3">
          <Heading>Outlet</Heading>
          <p className="mt-4 text-sm leading-relaxed text-white/85">{OUTLET.address}</p>
          <p className="mt-2 text-sm text-white/70">{OUTLET.hours}</p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-6 text-xs text-white/60">
          © {new Date().getFullYear()} {BRAND.name}. Hak cipta dilindungi.
        </Container>
      </div>
    </footer>
  );
};
