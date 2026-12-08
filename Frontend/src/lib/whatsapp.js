import { WHATSAPP_NUMBER } from "@/config/site";

export const waLink = (text = "") =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const GENERAL_MESSAGE =
  "Halo Dapur Amy, saya ingin bertanya dan memesan produk.";

export const productMessage = (name) =>
  `Halo Dapur Amy, saya ingin bertanya dan memesan ${name}. Apakah tersedia?`;

export const orderMessage = ({ name, product, qty, note }) =>
  [
    "Halo Dapur Amy, saya ingin memesan:",
    "",
    `Nama: ${name}`,
    `Produk: ${product}`,
    `Jumlah: ${qty}`,
    note ? `Catatan: ${note}` : null,
    "",
    "Terima kasih.",
  ]
    .filter((l) => l !== null)
    .join("\n");
