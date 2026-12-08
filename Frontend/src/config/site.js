// ============================================================
// KONFIGURASI WEBSITE DAPUR AMY
// Semua data bisnis ada di file ini agar mudah diubah.
// ============================================================

// Nomor WhatsApp resmi (format internasional, tanpa "+" dan tanpa "0" di depan)
export const WHATSAPP_NUMBER = "6281374539727";
export const WHATSAPP_DISPLAY = "0813-7453-9727";

export const BRAND = {
  name: "Dapur Amy",
  tagline: "Bakery & Traditional Cake Pekanbaru",
  description:
    "Aneka bakery, kue tradisional, brownies, camilan, dan oleh-oleh khas Pekanbaru untuk menemani setiap momen spesial Anda.",
};

export const OUTLET = {
  name: "Dapur Amy – Rumbai",
  address:
    "Jl. Umban Sari No. 35 C, Umban Sari, Rumbai, Kota Pekanbaru, Riau 28265",
  landmark: "Di depan Kampus Politeknik Caltex Riau",
  hours: "Senin–Minggu, 06.30–22.00 WIB",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Dapur Amy, Jl. Umban Sari No. 35 C, Umban Sari, Rumbai, Pekanbaru"
    ),
  services: ["Takeout", "Delivery", "Area parkir gratis", "Pembayaran kartu debit"],
};

// Isi URL media sosial jika sudah tersedia. Link kosong tidak ditampilkan.
export const SOCIALS = [
  { label: "Instagram", url: "" },
  { label: "Facebook", url: "" },
  { label: "TikTok", url: "" },
];

export const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Menu", href: "#menu" },
  { label: "Best Seller", href: "#best-seller" },
  { label: "Hampers", href: "#hampers" },
  { label: "Tentang Kami", href: "#tentang-kami" },
];

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1534432182912-63863115e106?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
  hampers:
    "https://images.unsplash.com/photo-1773450935809-512f3b662fe1?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
  about:
    "https://images.unsplash.com/photo-1767065888377-e5ffb4e39645?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1200",
};

// Harga: isi "price" dengan teks harga (mis. "Rp40.000"). Kosongkan ("") jika belum tersedia.
export const PRODUCTS = [
  {
    id: "ketan-talem-durian",
    name: "Ketan Talem Durian",
    category: "Kue Tradisional",
    description: "Ketan lembut dengan lapisan talam durian.",
    price: "Rp40.000",
    bestSeller: true,
    image:
      "https://images.unsplash.com/photo-1680345576151-bbc497ba969e?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    id: "brownies-blackforest",
    name: "Brownies Blackforest",
    category: "Brownies",
    description: "Brownies cokelat dengan sentuhan khas blackforest.",
    price: "",
    bestSeller: true,
    image:
      "https://images.unsplash.com/photo-1636743715220-d8f8dd900b87?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    id: "bolu-gulung-pandan-keju",
    name: "Bolu Gulung Pandan Keju",
    category: "Bolu",
    description: "Bolu gulung pandan dengan taburan keju.",
    price: "",
    bestSeller: true,
    image:
      "https://images.unsplash.com/photo-1694449052833-57aebb388474?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    id: "brownies-leleh-coklat",
    name: "Brownies Leleh Coklat",
    category: "Brownies",
    description: "Brownies dengan lelehan cokelat di atasnya.",
    price: "",
    bestSeller: true,
    image:
      "https://images.pexels.com/photos/36183209/pexels-photo-36183209.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: "aneka-roti-bakery",
    name: "Aneka Roti & Bakery",
    category: "Bakery",
    description: "Pilihan roti dan bakery. Tanyakan varian yang tersedia hari ini.",
    price: "",
    image:
      "https://images.unsplash.com/photo-1763297014734-e2ac58a6f3c0?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    id: "aneka-kue-tradisional",
    name: "Aneka Kue Tradisional",
    category: "Kue Tradisional",
    description: "Ragam kue tradisional. Tanyakan pilihan yang tersedia.",
    price: "",
    image:
      "https://images.unsplash.com/photo-1629685839866-c30fb431fe4e?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    id: "camilan-oleh-oleh",
    name: "Camilan & Oleh-oleh Khas Pekanbaru",
    category: "Bakery",
    description: "Camilan dan oleh-oleh khas Pekanbaru untuk dibawa pulang.",
    price: "",
    image:
      "https://images.unsplash.com/photo-1771580824774-a1910891af35?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=900",
  },
  {
    id: "hampers-bingkisan",
    name: "Hampers & Bingkisan",
    category: "Hampers",
    description: "Paket bingkisan untuk keluarga dan kerabat. Tanyakan isi paket.",
    price: "",
    image:
      "https://images.unsplash.com/photo-1773450935809-512f3b662fe1?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=900",
  },
];

export const CATEGORIES = ["Semua", "Bakery", "Brownies", "Kue Tradisional", "Bolu", "Hampers"];

// Testimoni: ganti placeholder dengan testimoni asli (dengan izin pelanggan).
// Selama "quote" kosong, kartu tampil sebagai placeholder.
export const TESTIMONIALS = [
  { id: 1, quote: "", name: "" },
  { id: 2, quote: "", name: "" },
  { id: 3, quote: "", name: "" },
];

export const FAQS = [
  {
    q: "Bagaimana cara melakukan pemesanan?",
    a: `Isi form pemesanan di website ini atau hubungi WhatsApp ${WHATSAPP_DISPLAY}. Pesanan dapat diambil langsung di outlet (takeout) atau diantar (delivery).`,
  },
  {
    q: "Apakah tersedia pilihan hampers?",
    a: "Ya, Dapur Amy menyediakan pilihan hampers dan bingkisan. Silakan tanyakan isi dan pilihan paket melalui WhatsApp.",
  },
  {
    q: "Bagaimana cara mengetahui ketersediaan produk?",
    a: "Ketersediaan produk dapat berubah setiap hari. Tanyakan langsung melalui WhatsApp sebelum memesan atau datang ke outlet.",
  },
  {
    q: "Di mana lokasi outlet Dapur Amy?",
    a: `${OUTLET.address} (${OUTLET.landmark}). Buka ${OUTLET.hours}.`,
  },
  {
    q: "Metode pembayaran apa saja yang tersedia?",
    a: "Di outlet tersedia pembayaran dengan kartu debit. Untuk metode lain, silakan tanyakan melalui WhatsApp.",
  },
];
