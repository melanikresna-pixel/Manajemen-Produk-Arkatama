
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



