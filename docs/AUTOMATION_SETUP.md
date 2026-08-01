# Setup checkout dan automation JStar

## 1. Supabase

1. Buat satu project Supabase.
2. Jalankan berurutan melalui SQL Editor:
   - `supabase/migrations/001_orders_and_fulfillment.sql`
   - `supabase/migrations/002_x_lead_pipeline.sql`
3. Simpan Project URL, service-role key, dan kredensial database. Service-role key hanya boleh dipakai server/n8n.

## 2. Environment Vercel

Tambahkan ke project `gpt30k` untuk Production, Preview, dan Development bila diperlukan:

```powershell
npx vercel env add PAKASIR_PROJECT_SLUG
npx vercel env add PAKASIR_API_KEY
npx vercel env add SUPABASE_URL
npx vercel env add SUPABASE_SERVICE_ROLE_KEY
npx vercel env add APP_URL
npx vercel env add OPENAI_API_KEY
npx vercel env add OPENAI_MODEL
npx vercel env add AUTOMATION_API_TOKEN
```

Nilai `APP_URL` adalah `https://gpt30k.biz.id`. Nilai model default dalam kode adalah `gpt-5.6`, tetapi dapat diganti melalui `OPENAI_MODEL` tanpa mengubah source.

Redeploy setelah environment berubah.

## 3. Pakasir

Pada project Pakasir, isi Webhook URL:

```text
https://gpt30k.biz.id/api/webhooks/pakasir
```

Checkout membuat `order_id` dan nominal dari katalog server. Webhook tidak langsung dipercaya: backend memanggil Transaction Detail API, memeriksa status, order ID, dan nominal sebelum menandai order dibayar.

## 4. Inventory otomatis

Isi stok melalui Supabase SQL Editor. Nilai `sku` harus sesuai `api/_catalog.js`.

```sql
insert into inventory_items (sku, secret_payload) values
  ('canva_1m', 'Instruksi/akses untuk unit stok pertama'),
  ('canva_1m', 'Instruksi/akses untuk unit stok kedua');
```

Setelah pembayaran terverifikasi, database mengklaim satu item `AVAILABLE` secara atomik. Jika stok kosong, order tetap `FULFILLMENT_PENDING` dan tidak dianggap selesai.

## 5. n8n lokal

```powershell
Set-Location automation
Copy-Item .env.example .env
docker compose up -d --build
```

Buka `http://localhost:5678`, lalu:

1. Buat credential PostgreSQL dengan `SUPABASE_DB_*`.
2. Import `n8n/x-lead-pipeline.json`.
3. Import `n8n/x-reply-dispatcher.json`.
4. Pilih credential PostgreSQL pada seluruh node Postgres.
5. Isi `.env`:

```env
CLASSIFIER_WEBHOOK_URL=https://gpt30k.biz.id/api/automation/classify
REPLY_DRAFT_WEBHOOK_URL=https://gpt30k.biz.id/api/automation/draft
AUTOMATION_API_TOKEN=sama-dengan-yang-ada-di-vercel
```

Sesuaikan `MONID_SEARCH_URL` dan mapping response pada node `Normalize posts` berdasarkan response nyata Monid.

## 6. Login X dan mode preview

Login dilakukan lokal agar password X tidak disimpan di n8n:

```powershell
Set-Location automation/playwright-worker
npm install
npx playwright install chromium
npm run login -- main
```

Salin `profiles/main.json` ke volume/folder worker di VPS. Default `ALLOW_X_SUBMIT=false`, sehingga worker hanya mengisi composer dan membuat screenshot. Setelah preview konsisten:

```env
ALLOW_X_SUBMIT=true
PLAYWRIGHT_HEADLESS=true
```

Job tetap harus memiliki status `approved`; dispatcher tidak mengambil job `manual_review`.

Approval dapat dikirim dari Telegram/n8n atau terminal ke endpoint berikut (gunakan token yang sama dengan Vercel):

```powershell
curl.exe -X POST https://gpt30k.biz.id/api/automation/replies/decision `
  -H "Authorization: Bearer TOKEN_ANDA" `
  -H "Content-Type: application/json" `
  -d '{"job_id":"UUID_JOB","decision":"approve"}'
```

## 7. Uji berurutan

1. Test endpoint checkout dengan Pakasir sandbox.
2. Simulasikan pembayaran dan pastikan order menjadi `FULFILLMENT_PENDING` atau `FULFILLED`.
3. Jalankan pipeline X sekali secara manual.
4. Pastikan seller/OTHER tidak masuk reply queue.
5. Approve satu draft dan pertahankan `ALLOW_X_SUBMIT=false`.
6. Periksa screenshot worker.
7. Aktifkan submit hanya setelah selector, session, dan teks draft tervalidasi.
