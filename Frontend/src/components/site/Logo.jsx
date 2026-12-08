// Area logo navbar.
// Untuk memasang logo asli: simpan file di /public (mis. /public/logo.png)
// lalu isi LOGO_SRC = "/logo.png".
const LOGO_SRC =
  "https://customer-assets-v7afamib.emergentagent.net/job_dapur-amy-pekanbaru--1ealgzmu/artifacts/9e49af0d43f22099_unnamed.png";

export const Logo = () => (
  <a
    href="#beranda"
    aria-label="Dapur Amy – kembali ke beranda"
    data-testid="navbar-logo-area"
    className="flex h-14 shrink-0 items-center gap-3"
  >
    {LOGO_SRC && (
      <img src={LOGO_SRC} alt="Logo Dapur Amy" className="h-14 w-14 rounded-full object-cover" />
    )}
    <span data-testid="navbar-brand-name" className="text-lg font-semibold tracking-tight text-maroon">
      Dapur Amy
    </span>
  </a>
);
