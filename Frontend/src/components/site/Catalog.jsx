import { Container, SectionHeading } from "./SectionHeading.jsx";
import { ProductCard } from "./ProductCard";
import { CATEGORIES, PRODUCTS } from "@/config/site";

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

export const Catalog = ({ category, setCategory }) => {
  const items = category === "Semua" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  return (
    <section id="menu" data-testid="catalog-section" className="scroll-mt-20 bg-mist py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Menu"
          title="Katalog Menu"
          description="Pilih kategori untuk melihat produk. Ketersediaan dapat berubah setiap hari — tanyakan melalui WhatsApp."
        />
        <div role="tablist" aria-label="Kategori menu" className="mt-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c)}
                data-testid={`catalog-filter-${slug(c)}`}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "border-maroon bg-maroon text-white"
                    : "border-sky-line bg-white text-ink hover:border-maroon hover:text-maroon"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
        <div data-testid="catalog-grid" className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} prefix="catalog" buttonLabel="Pesan" />
          ))}
        </div>
      </Container>
    </section>
  );
};
