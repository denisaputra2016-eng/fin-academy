# Panduan Teknis Detail & Rigid: Supabase, Google Apps Script, dan Vercel (FIN Academy)

Ikuti langkah-langkah berikut **secara berurutan** dari Bagian A sampai Bagian D agar seluruh sistem (Database, Google Forms + Spreadsheet, Landing Page, dan Slide Presentasi) terhubung sempurna.

---

## BAGIAN A: Setup Database Supabase (Dari Nol hingga Siap Pakai)

### Langkah A1 — Buat Akun & Project Supabase
1. Buka browser dan kunjungi [https://supabase.com](https://supabase.com), lalu klik **Start your project** / **Sign In** (disarankan login menggunakan akun GitHub Anda).
2. Setelah masuk ke Dashboard, klik tombol **New Project**.
3. Pilih Organization Anda (atau biarkan default), lalu isi form:
   - **Name:** `fin-academy`
   - **Database Password:** buat password yang kuat dan **catat di notepad** (contoh: `FinAcademy2026!#`).
   - **Region:** pilih **Southeast Asia (Singapore)** agar akses dari Indonesia cepat.
4. Klik **Create new project** dan tunggu 1–2 menit hingga status project berubah menjadi hijau (*Active*).

### Langkah A2 — Jalankan Script SQL (`supabase-schema.sql`)
1. Di menu sidebar kiri Supabase, klik ikon **SQL Editor** (ikon `>_` atau lembar kode).
2. Klik tombol **+ New query** (atau **New blank query**).
3. Di komputer Anda, buka file `supabase-schema.sql` yang ada di folder `c:\Users\acer\Downloads\fin-academy\supabase-schema.sql`, lalu tekan `Ctrl + A` dan `Ctrl + C` untuk menyalin seluruh isinya.
4. Kembali ke SQL Editor di Supabase, klik area editor kosong, lalu tekan `Ctrl + V`.
5. Klik tombol **Run** di pojok kanan bawah (atau tekan `Ctrl + Enter`).
6. Pastikan di bagian bawah muncul pesan hijau: **`Success. No rows returned`** (atau status sukses).

### Langkah A3 — Verifikasi Tabel & Data Awal
1. Di menu sidebar kiri Supabase, klik ikon **Table Editor** (ikon tabel).
2. Pastikan muncul **4 tabel** di skema `public`:
   - `programs` -> klik tabel ini dan pastikan sudah ada **3 baris**: `little-coder`, `junior-coder`, `teen-developer`.
   - `student_progress` -> klik tabel ini dan pastikan sudah ada **3 baris** siswa demo (`FIN-2026-001`, `FIN-2026-002`, `FIN-2026-003`).
   - `orders` -> masih kosong (akan terisi otomatis saat ada yang Checkout di Landing Page).
   - `trial_bookings` -> masih kosong (akan terisi otomatis saat ada yang daftar Free Trial).

### Langkah A4 — Ambil Kunci Koneksi (URL & Anon Key)
1. Di menu sidebar kiri Supabase, klik **Project Settings** (ikon roda gigi di paling bawah).
2. Klik sub-menu **API** (atau **Data API** / **API Keys**).
3. Salin dan simpan 2 nilai ini di Notepad Anda:
   - **Project URL** (contoh: `https://abcdefghijklm.supabase.co`) -> ini untuk `NEXT_PUBLIC_SUPABASE_URL`.
   - **Project API Keys -> `anon` `public`** (string panjang diawali `eyJ...`) -> ini untuk `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

---

## BAGIAN B: Setup Google Apps Script (2 Google Form + 1 Spreadsheet Terpadu)

### Langkah B1 — Buat Project Apps Script
1. Login ke akun Google yang ingin Anda gunakan untuk menyimpan Google Form & Spreadsheet.
2. Buka [https://script.google.com](https://script.google.com).
3. Klik tombol **+ New project** di pojok kiri atas.
4. Klik judul *Untitled project* di atas, ubah menjadi `FIN Academy Generator`, lalu klik **Rename**.

### Langkah B2 — Tempel & Simpan Kode
1. Di editor kode (`Code.gs`), hapus semua teks bawaan (`function myFunction() { ... }`) hingga benar-benar kosong.
2. Buka file `google-apps-script.gs` di folder `c:\Users\acer\Downloads\fin-academy\google-apps-script.gs`, tekan `Ctrl + A` lalu `Ctrl + C`.
3. Tempel (`Ctrl + V`) ke editor `Code.gs` di `script.google.com`.
4. Tekan `Ctrl + S` (ikon Disket) untuk menyimpan.

### Langkah B3 — Jalankan Fungsi Pembuat Form & Spreadsheet
1. Di toolbar atas editor, pastikan dropdown fungsi di sebelah tombol **Debug** terpilih: **`setupFINAcademyFormsAndSheet`**.
2. Klik tombol **Run**.
3. Akan muncul popup **Authorization required** -> klik **Review permissions**.
4. Pilih akun Google Anda.
5. Jika muncul layar peringatan *"Google hasn't verified this app"*:
   - Klik teks **Advanced** (atau **Lanjutan**) di kiri bawah.
   - Klik teks **Go to FIN Academy Generator (unsafe)** di bagian paling bawah.
   - Klik **Allow** (atau **Izinkan**).
6. Tunggu 5–10 detik hingga proses selesai.

### Langkah B4 — Ambil Link Hasil dari Execution Log
1. Lihat panel **Execution log** di bagian bawah layar. Anda akan melihat 5 baris penting:
   - `1. Link Google Spreadsheet Terpadu: https://docs.google.com/spreadsheets/d/...`
   - `2. Link Form 1 (Survei Pasar - Bagikan ke Responden): https://docs.google.com/forms/d/e/.../viewform`
   - `3. Link Form 2 (Uji Produk - Bagikan ke Responden): https://docs.google.com/forms/d/e/.../viewform`
   - `4. ID Form 1: ...`
   - `5. ID Form 2: ...`
2. **Salin dan simpan ke-5 baris tersebut di Notepad!**
3. Buka Link Spreadsheet tersebut di tab baru: pastikan sudah ada tab `Form Responses 1` (untuk Form 1), `Form Responses 2` (untuk Form 2), dan tab **`Analisis_Uji_Produk`** yang otomatis menghitung rata-rata & persentase kelayakan.

### Langkah B5 — (Opsional) Uji Coba Simulasi 10 Responden di Form 2
> **Catatan:** Untuk Uji Kompetensi resmi, sangat disarankan menyebarkan Link Form 1 & Form 2 ke 10 kontak/orang tua nyata. Namun jika Anda ingin menguji rumus Spreadsheet terlebih dahulu:
1. Di bagian bawah kode `Code.gs`, cari fungsi `testSimulate10Responses(form1Id, form2Id)`.
2. Untuk menjalankannya langsung tanpa parameter dari UI Apps Script, buat sementara 1 fungsi kecil di paling bawah:
   ```javascript
   function jalankanSimulasi() {
     testSimulate10Responses("PASTE_ID_FORM_1_DISINI", "PASTE_ID_FORM_2_DISINI");
   }
   ```
3. Tekan `Ctrl + S`, pilih `jalankanSimulasi` di dropdown toolbar atas, lalu klik **Run**.
4. Cek tab `Form Responses 2` dan `Analisis_Uji_Produk` di Spreadsheet Anda — 10 baris data simulasi akan masuk dan persentase otomatis terhitung!

---

## BAGIAN C: Deploy Landing Page & Slide Presentasi ke Vercel

### Langkah C1 — Upload Proyek ke GitHub
1. Buat repository baru di [https://github.com/new](https://github.com/new) dengan nama `fin-academy` (Public atau Private). Jangan centang *Add a README file*.
2. Buka PowerShell / Terminal di folder `c:\Users\acer\Downloads\fin-academy`, lalu jalankan perintah ini satu per satu:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit FIN Academy landing page and portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME_GITHUB_ANDA/fin-academy.git
   git push -u origin main
   ```
   *(Ganti `USERNAME_GITHUB_ANDA` dengan username GitHub Anda).*

### Langkah C2 — Import & Setting Environment Variables di Vercel
1. Buka [https://vercel.com](https://vercel.com) dan login menggunakan akun **GitHub** Anda.
2. Klik tombol **Add New...** -> pilih **Project**.
3. Di daftar *Import Git Repository*, cari **`fin-academy`** lalu klik **Import**.
4. Pada halaman *Configure Project*:
   - **Framework Preset:** biarkan otomatis **Next.js**.
   - **Root Directory:** biarkan `./`.
   - Klik bagian **Environment Variables** untuk membukanya, lalu tambahkan **3 variabel** berikut satu per satu (klik *Add* setiap selesai mengisi satu):
     1. Name: `NEXT_PUBLIC_SUPABASE_URL` | Value: *(tempel Project URL dari Langkah A4)*
     2. Name: `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Value: *(tempel Anon Key dari Langkah A4)*
     3. Name: `NEXT_PUBLIC_WHATSAPP_NUMBER` | Value: `6281234567890` *(ganti dengan nomor WA Admin Anda berawalan `62` tanpa `+` atau spasi)*
5. Klik tombol **Deploy**.
6. Tunggu 1–2 menit hingga muncul layar **Congratulations!** dan Anda mendapatkan URL live (contoh: `https://fin-academy-xxx.vercel.app`).

---

## BAGIAN D: Verifikasi End-to-End & Ekspor Slide PDF Uji Kompetensi

1. **Tes Database Live (Vercel -> Supabase):**
   - Buka URL Vercel Anda (`https://fin-academy-xxx.vercel.app`).
   - Klik **Pilih & Checkout Sekarang** pada salah satu program, isi form, dan klik **Buat Invoice & Daftar Sekarang**.
   - Pastikan muncul tulisan hijau/biru **"ke Database Supabase"** (bukan Mode Demo Lokal).
   - Buka **Supabase -> Table Editor -> `orders`**: pastikan data pendaftar baru tersebut langsung muncul di tabel!
   - Ulangi tes pada form **Free Trial** -> cek tabel `trial_bookings` di Supabase.
2. **Pasang Link Asli ke Slide Presentasi:**
   - Buka `https://fin-academy-xxx.vercel.app/presentasi`.
   - Di toolbar atas, klik **Atur Link Data Dukung**.
   - Tempelkan Link GForm 1, GForm 2, Spreadsheet (dari Langkah B4), serta Link IG/FB/Meta Ads/Google Maps Anda.
3. **Ekspor Slide ke PDF (16:9):**
   - Klik tombol **Export / Print PDF (16:9)** di pojok kanan atas `/presentasi`.
   - Pada dialog print browser:
     - **Destination:** `Save as PDF`
     - **Layout:** `Landscape`
     - **Margins:** `None`
     - **Options:** Centang **Background graphics**
   - Klik **Save** -> file PDF 16 slide portofolio siap disajikan saat Uji Kompetensi!
