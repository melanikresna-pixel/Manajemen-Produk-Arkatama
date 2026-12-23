# Manajemen Produk — PWA + SPA

Aplikasi manajemen produk sederhana untuk skill test Front End Developer (magang). Dibangun dengan **Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui**, berjalan sebagai **PWA** dan **SPA**, serta mengonsumsi API publik [DummyJSON](https://dummyjson.com).

## Fitur

- 🔐 **Login** — autentikasi via `POST /auth/login`, token disimpan di `localStorage`, validasi username/password wajib diisi, redirect ke dashboard, halaman tetap terproteksi setelah refresh.
- 🏠 **Dashboard** — total produk, produk terbaru, tombol ke manajemen produk.
- 📦 **CRUD Produk** — daftar produk, pencarian, paginasi, tambah (preview gambar opsional), ubah, hapus dengan konfirmasi.
- ⚠️ **Error handling** — toast notifikasi saat gagal login, memuat, menyimpan, atau menghapus.
- 🎨 **UI** — Tailwind CSS + shadcn/ui, bersih dan modern.
- 📱 **PWA** — `manifest.json` dan service worker, dapat dipasang (install) di browser.

## Akun Demo (DummyJSON)

Gunakan salah satu akun berikut untuk login:

| Username | Password |
|----------|----------|
| `emilys` | `emilyspass` |
| `kminchelle` | `0lelplR` |

> Catatan: DummyJSON adalah API mock. Produk yang ditambah/ubah/hapus hanya bersifat simulasi di tampilan (DummyJSON tidak menyimpan upload gambar secara permanen).

## Cara Mencoba Aplikasi Ini

### 1. Clone repository

```bash
git clone https://github.com/melanykresna/Manajemen-Produk-Arkatama.git
cd Manajemen-Produk-Arkatama
```

### 2. Install dependensi

```bash
npm install
```

### 3. Jalankan development server

```bash
npm run dev
```

Buka browser di [http://localhost:3000](http://localhost:3000).

### 4. Build untuk produksi (opsional)

```bash
npm run build
npm run start
```

## Struktur Folder Singkat

```
pm-app/
├── app/
│   ├── page.tsx                 # Halaman login (root)
│   ├── dashboard/page.tsx       # Dashboard (dilindungi)
│   ├── products/page.tsx        # Daftar produk + cari + paginasi (dilindungi)
│   ├── products/create/page.tsx # Tambah produk (dilindungi)
│   └── products/[id]/page.tsx   # Detail/ubah produk (dilindungi)
├── components/
│   ├── auth-guard.tsx           # Proteksi halaman (cek token localStorage)
│   ├── login-form.tsx           # Form login
│   ├── product-card.tsx         # Kartu produk
│   ├── product-form.tsx         # Form tambah/ubah produk
│   └── ui/                      # Komponen shadcn/ui
├── lib/
│   ├── api.ts                   # Klien fetch ke DummyJSON
│   ├── auth.ts                  # Simpan/baca token & user di localStorage
│   ├── format.ts                # Format harga
│   └── utils.ts                 # Fungsi cn() untuk class Tailwind
├── public/
│   ├── manifest.json            # Manifes PWA
│   ├── sw.js                    # Service worker
│   └── icons/                   # Ikon PWA
├── next.config.ts               # Konfigurasi Next.js
├── tailwind.config.ts           # Konfigurasi Tailwind
├── tsconfig.json                # Konfigurasi TypeScript
└── README.md                    # Panduan ini
```

## Deployment (nilai tambah)

Project siap di-deploy ke **Vercel** (direkomensikan untuk Next.js):

```bash
npx vercel
```

atau unggah ke GitHub lalu hubungkan repository ke Vercel/Netlify.

## Teknologi

- [Next.js 16](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [sonner](https://sonner.emilkowalski.so/) (toast)
- [DummyJSON API](https://dummyjson.com) (data produk & autentikasi)

## Pengumpulan TES

Serahkan:
1. Link repository GitHub (ini).
2. Cara menjalankan project (lihat bagian "Cara Mencoba Aplikasi Ini" di atas).
3. (Opsional) Link deploy ke Vercel / Netlify.
