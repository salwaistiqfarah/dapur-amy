import { waLink, productMessage } from "@/lib/whatsapp";

export const ProductCard = ({ product, prefix = "product", buttonLabel = "Tanya & Pesan" }) => (
  <article
    data-testid={`${prefix}-card-${product.id}`}
    className="group flex h-full flex-col overflow-hidden rounded-xl border border-sky-line bg-white transition-shadow duration-300 hover:shadow-[0_6px_24px_-12px_rgba(41,41,41,0.18)]"
  >
    <div className="aspect-[4/3] overflow-hidden bg-mist">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
    <div className="flex grow flex-col p-5">
      <p className="text-xs font-medium text-ink-soft">{product.category}</p>
      <h3 className="mt-1.5 text-[17px] font-semibold leading-snug text-ink">{product.name}</h3>
      <p className="mt-2 grow text-sm leading-relaxed text-ink-soft">{product.description}</p>
      <p
        data-testid={`${prefix}-price-${product.id}`}
        className={`mt-4 text-[15px] ${product.price ? "font-semibold text-maroon" : "text-sm font-medium text-ink-soft"}`}
      >
        {product.price || "Tanya harga via WhatsApp"}
      </p>
      <a
        href={waLink(productMessage(product.name))}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={`${prefix}-order-button-${product.id}`}
        className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-sky-line py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-maroon hover:bg-maroon hover:text-white"
      >
        {buttonLabel}
      </a>
    </div>
  </article>
);
