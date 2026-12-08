import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Container, SectionHeading } from "./SectionHeading.jsx";
import { PRODUCTS, WHATSAPP_DISPLAY, OUTLET } from "@/config/site";
import { waLink, orderMessage } from "@/lib/whatsapp";

const EMPTY = { name: "", product: "", qty: "1", note: "" };
const fieldCls = "h-12 rounded-lg border-sky-line bg-white text-[15px] text-ink focus-visible:ring-1 focus-visible:ring-maroon focus-visible:ring-offset-0";

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Mohon isi nama Anda.";
  if (!f.product) e.product = "Mohon pilih produk.";
  const n = Number(f.qty);
  if (!Number.isInteger(n) || n < 1) e.qty = "Jumlah minimal 1.";
  return e;
};

const FieldError = ({ msg, id }) => msg ? <p data-testid={id} className="mt-1.5 text-xs font-medium text-maroon">{msg}</p> : null;

export const OrderForm = () => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length) {
      toast.error("Mohon lengkapi data pesanan.");
      return;
    }
    window.open(waLink(orderMessage({ ...form, name: form.name.trim(), note: form.note.trim() })), "_blank", "noopener,noreferrer");
    toast.success("Membuka WhatsApp untuk mengirim pesanan Anda.");
  };

  return (
    <section id="pesan" data-testid="order-section" className="scroll-mt-20 bg-white py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Pemesanan"
            title="Pesan Sekarang"
            description="Isi form berikut, pesan Anda akan tersusun otomatis dan dikirim melalui WhatsApp."
          />
          <dl className="mt-10 space-y-5 text-sm">
            <div className="border-t border-sky-line pt-5">
              <dt className="font-medium text-ink">WhatsApp</dt>
              <dd className="mt-1 text-ink-soft">{WHATSAPP_DISPLAY}</dd>
            </div>
            <div className="border-t border-sky-line pt-5">
              <dt className="font-medium text-ink">Pengambilan</dt>
              <dd className="mt-1 text-ink-soft">Takeout di outlet atau delivery</dd>
            </div>
            <div className="border-t border-sky-line pt-5">
              <dt className="font-medium text-ink">Jam operasional</dt>
              <dd className="mt-1 text-ink-soft">{OUTLET.hours}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={submit} noValidate data-testid="order-form" className="rounded-xl border border-sky-line bg-cream p-6 sm:p-10 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="name" className="text-sm font-medium text-ink">Nama pelanggan *</Label>
              <Input id="name" value={form.name} onChange={(e) => set("name")(e.target.value)} placeholder="Nama Anda" data-testid="order-name-input" className={`mt-2 ${fieldCls}`} />
              <FieldError msg={errors.name} id="order-name-error" />
            </div>
            <div>
              <Label className="text-sm font-medium text-ink">Produk *</Label>
              <Select value={form.product} onValueChange={set("product")}>
                <SelectTrigger data-testid="order-product-select" className={`mt-2 ${fieldCls}`}>
                  <SelectValue placeholder="Pilih produk" />
                </SelectTrigger>
                <SelectContent>
                  {PRODUCTS.map((p) => (
                    <SelectItem key={p.id} value={p.name} data-testid={`order-product-option-${p.id}`}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError msg={errors.product} id="order-product-error" />
            </div>
            <div>
              <Label htmlFor="qty" className="text-sm font-medium text-ink">Jumlah *</Label>
              <Input id="qty" type="number" min="1" inputMode="numeric" value={form.qty} onChange={(e) => set("qty")(e.target.value)} data-testid="order-qty-input" className={`mt-2 ${fieldCls}`} />
              <FieldError msg={errors.qty} id="order-qty-error" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="note" className="text-sm font-medium text-ink">Catatan tambahan</Label>
              <Textarea id="note" rows={4} value={form.note} onChange={(e) => set("note")(e.target.value)} placeholder="Contoh: tanggal ambil, takeout atau delivery, alamat pengantaran" data-testid="order-note-input" className={`mt-2 min-h-[120px] ${fieldCls} h-auto`} />
            </div>
          </div>
          <button type="submit" data-testid="order-submit-button" className="mt-8 w-full rounded-lg bg-maroon py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-maroon-dark">
            Kirim Pesanan via WhatsApp
          </button>
        </form>
      </Container>
    </section>
  );
};
