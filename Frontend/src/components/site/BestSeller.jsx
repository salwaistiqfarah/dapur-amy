import { Container, SectionHeading } from "./SectionHeading.jsx";
import { ProductCard } from "./ProductCard";
import { PRODUCTS } from "@/config/site";

export const BestSeller = () => (
  <section id="best-seller" data-testid="best-seller-section" className="scroll-mt-20 bg-mist py-16 md:py-24">
    <Container>
      <SectionHeading
        eyebrow="Best Seller"
        title="Favorit Pelanggan"
        description="Pilihan produk Dapur Amy yang siap menemani momen spesial Anda."
      />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {PRODUCTS.filter((p) => p.bestSeller).map((p) => (
          <ProductCard key={p.id} product={p} prefix="bestseller" />
        ))}
      </div>
    </Container>
  </section>
);
