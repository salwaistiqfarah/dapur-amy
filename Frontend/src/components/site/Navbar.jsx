import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./SectionHeading.jsx";
import { NAV_LINKS } from "@/config/site";
import { waLink, GENERAL_MESSAGE } from "@/lib/whatsapp";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`sticky top-0 z-50 bg-white transition-[border-color] duration-200 border-b ${
        scrolled ? "border-sky-line" : "border-transparent"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.href.slice(1)}`}
              className="text-[15px] font-medium text-ink transition-colors duration-200 hover:text-maroon"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="navbar-whatsapp-button"
            className="hidden rounded-lg bg-maroon px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-maroon-dark sm:inline-flex"
          >
            Pesan via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            data-testid="navbar-hamburger-button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sky-line text-ink transition-colors hover:bg-mist lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <div data-testid="mobile-menu" className="border-t border-sky-line bg-white lg:hidden">
          <Container className="flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-link-${l.href.slice(1)}`}
                className="border-b border-mist py-3.5 text-[15px] font-medium text-ink last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href={waLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="mobile-whatsapp-button"
              className="my-3 rounded-lg bg-maroon py-3 text-center text-sm font-medium text-white transition-colors hover:bg-maroon-dark"
            >
              Pesan via WhatsApp
            </a>
          </Container>
        </div>
      )}
    </header>
  );
};
