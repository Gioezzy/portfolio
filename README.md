# 🚀 3D Portfolio

Selamat datang di repositori portofolio pribadi saya! 🎉

Proyek ini adalah portofolio interaktif berbasis **Next.js** dengan visual 3D, animasi, dan pengalaman pengguna yang dirancang untuk menampilkan kemampuan saya, proyek, dan kreativitas dalam cara yang modern.

## ✨ Tentang Proyek

- Dibangun dengan **Next.js 16** dan **React 18**.
- Menggunakan **Tailwind CSS** untuk styling dan layout responsif.
- Menyajikan efek 3D dengan **Spline Runtime** dan **Three.js**.
- Animasi halus menggunakan **Framer Motion** dan **GSAP**.
- Terdapat halaman `About`, `Blog`, `Projects`, dan `Contact` untuk navigasi yang mudah.
- Form kontak dikirim melalui **Resend** untuk pengalaman pengiriman email yang cepat.

## 🔥 Fitur Utama

- **Tampilan 3D interaktif** dengan keyboard dan elemen 3D.
- **Animasi halaman dan scroll** yang halus.
- **Mode gelap/terang** dengan `next-themes`.
- **Form kontak fungsional** dengan validasi dan pengiriman email.
- Halaman portofolio proyek yang disusun dalam struktur `src/data/projects.tsx`.
- Komponen UI yang dapat digunakan ulang seperti tombol, dialog, dan tooltip.

## 🧩 Struktur Proyek

- `src/app/` — Halaman aplikasi Next.js.
- `src/components/` — Komponen UI dan komponen halaman.
- `src/components/sections/` — Section untuk `hero`, `skills`, `projects`, dan `contact`.
- `src/data/` — Data proyek, sertifikat, dan konfigurasi.
- `src/lib/` — Utility dan helper.
- `src/hooks/` — Hook khusus untuk interaksi dan layout.

## 🛠️ Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP
- Spline Runtime
- Three.js
- Resend
- Zod
- Socket.io Client

## 🚀 Menjalankan Proyek

1. Clone repositori ini:

   ```bash
   git clone https://github.com/Gioezzy/portofolio.git
   ```

2. Masuk ke folder proyek:

   ```bash
   cd 3D-portofolio
   ```

3. Install dependency:

   ```bash
   npm install
   ```

4. Buat file `.env.local` di root proyek dan tambahkan:

   ```env
   RESEND_API_KEY=your_resend_api_key_here
   ```

5. Jalankan server development:

   ```bash
   npm run dev
   ```

6. Buka di browser:
   ```
   http://localhost:3000
   ```

## 🎯 Catatan

- Pastikan API key `RESEND_API_KEY` tidak dikomit ke repositori.
- Jika ingin mengubah konten, edit data di `src/data/` dan halaman di `src/app/`.
- Untuk memperbarui animasi atau tata letak, lihat komponen di `src/components/`.

## 📬 Kontak

Hubungi saya untuk kolaborasi, peluang, atau pertanyaan:

- **Email:** `giovanniyuda29@gmail.com`
- **LinkedIn:** [Giovanni Yuda](https://www.linkedin.com/in/giovanni-yuda/)

---

✨ Terima kasih telah melihat proyek ini! Jika kamu menyukai desainnya, beri bintang ⭐ pada repositori.
