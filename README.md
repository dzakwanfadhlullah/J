# JStar landing page

Landing page React + Tailwind CSS dengan motion dari Framer Motion dan GSAP.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka `http://127.0.0.1:5173` (atau URL yang ditampilkan Vite).

## Build production

```bash
npm run build
npm run preview
```

Tombol produk membuka checkout otomatis; WhatsApp tetap tersedia sebagai kanal bantuan dan fallback.

URL checkout Shopee dapat diatur melalui environment variable `VITE_SHOPEE_URL`.
URL profil X dapat diatur melalui environment variable `VITE_X_URL`.

## Checkout otomatis dan pipeline X

Fondasi checkout Pakasir, order/status API, Supabase schema, inventory fulfillment, n8n workflows, dan Playwright preview worker tersedia di repository ini. Lihat [docs/AUTOMATION_SETUP.md](docs/AUTOMATION_SETUP.md) untuk setup environment, webhook, database, dan pengujian.
