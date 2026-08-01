# JStar automation

Folder ini berisi workflow n8n untuk akuisisi lead dari X. Reply dibuat pendek, kontekstual, dan mengarahkan orang untuk melihat profil `@skrrtpapa`, bukan mengirim URL checkout langsung.

## Mode awal

Workflow default berhenti di `MANUAL_APPROVAL`. Ubah ke automatic hanya setelah classifier dan draft reply stabil. Isi credential berikut di n8n:

- `MONID_API_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY` (atau provider LLM yang dipakai)
- `TELEGRAM_BOT_TOKEN` dan `TELEGRAM_CHAT_ID` bila ingin approval Telegram

Import `n8n/x-lead-pipeline.json` dan `n8n/x-reply-dispatcher.json`. Pipeline pertama mengumpulkan, menilai, dan membuat draft. Dispatcher hanya mengambil job berstatus `approved`. Node HTTP Monid dan LLM memiliki placeholder URL/body yang harus disesuaikan dengan akun Anda karena endpoint provider dan format response dapat berbeda.

`ALLOW_X_SUBMIT=false` membuat Playwright hanya mengisi composer dan menyimpan screenshot. Setelah login session dan selector terverifikasi, ubah menjadi `true` agar job yang sudah disetujui dapat dikirim.

## Prinsip reply

Contoh output:

> Kalau lagi cari akses ChatGPT Plus, kami ada beberapa opsi yang bisa disesuaikan. Cek profil @skrrtpapa ya — semoga membantu.

Classifier wajib menolak seller, diskusi umum, keluhan, dan konteks yang ambigu. Simpan setiap koreksi manual ke tabel contoh intent agar retrieval bertambah dari data nyata.
