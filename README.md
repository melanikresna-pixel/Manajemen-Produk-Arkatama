# Manajemen Produk — PWA + SPA

Aplikasi manajemen produk sederhana untuk skill test Front End Developer (magang). Dibangun dengan **Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui**, berjalan sebagai **PWA** dan **SPA**, serta mengonsumsi API publik [DummyJSON](https://dummyjson.com).

## Fitur yang tersedia

- 🔐 **Login** — autentikasi via `POST /auth/login`, token disimpan di `localStorage`, validasi username/password wajib diisi, redirect ke dashboard setelah sukses, halaman tetap terproteksi setelah refresh (token dicek dari localStorage).
- 🏠 **Dashboard** — ringkasan total produk dan produk terbaru, tombol ke manajemen produk, tombol keluar.
- 📦 **CRUD Produk**
  - Lihat daftar produk dengan pencarian dan paginasi.
  - Tambah produk (form dengan validasi: nama, harga, deskripsi wajib; input gambar dengan pratinjau).
  - Ubah produk berdasarkan ID.
  - Hapus produk dengan konfirmasi terlebih dahulu.
- ⚠️ **Error handling** — pesan kesalahan ditampilkan melalui toast saat gagal login, memuat, menyimpan, atau menghapus.
- 🎨 **UI** — Tailwind CSS + shadcn/ui, bersih dan modern.
- 📱 **PWA** — `manifest.json` dan service worker (`sw.js`), dapat dipasang (install) dan shell aplikasi tersimpan cache untuk akses offline.

## Teknologi

- [Next.js 16](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) + [sonner](https://sonner.emilkowalski.so/) (toast)
- [DummyJSON API](https://dummyjson.com) (data produk & autentikasi)

## Cara menjalankan project

1. Clone repository ini:
   ```bash
   git clone <url-repo-anda>
   cd pm-app
   ```
2. Install dependensi:
   ```bash
   npm install
   ```
3. Jalankan development server:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000).
4. Build untuk produksi:
   ```bash
   npm run build
   npm run start
   ```

## Akun demo (DummyJSON)

Gunakan salah satu akun berikut untuk login:

- Username: `kminchelle`, Password: `0lelplR`
- atau Username: `emilys`, Password: `emilyspass`

Catatan: DummyJSON adalah API mock. Produk yang ditambah/ubah/hapus lewat formulir hanya bersifat simulasi di tampilan (DummyJSON tidak menyimpan upload gambar secara permanen).

## PWA

Aplikasi dapat dipasang sebagai aplikasi di ponsel/desktop melalui prompt "Install app" browser. Service worker menyimpan cache halaman masuk dan data API dari `dummyjson.com`.

## Struktur folder singkat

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
│   ├── providers.tsx            # Auth context + toast
│   ├── login-form.tsx           # Form login
│   ├── product-card.tsx         # Kartu produk
│   ├── product-form.tsx         # Form tambah/ubah produk
│   ├── sw-register.tsx          # Pendaftaran service worker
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
└── next.config.ts               # Konfigurasi Next.js (gambar dari dummyjson.com)
```

## Contoh kode

Login ke DummyJSON dan simpan token (`lib/api.ts` + `lib/auth.ts`):

```ts
export const authApi = {
  login: (username: string, password: string) =>
    request<AuthUser>(
      `${BASE_URL}/auth/login`,
      { method: "POST", body: JSON.stringify({ username, password }) }
    ),
};
```

```ts
export function signIn(user: AuthUser) {
  setSession(user);   // simpan token + user ke localStorage
  setUser(user);
}
```

Contoh CRUD produk (`lib/api.ts`):

```ts
export const productApi = {
  list: (params?) => request<ListResult>(url),            // GET /products
  get: (id) => request<Product>(`${BASE_URL}/products/${id}`),
  create: (data) => request(`${BASE_URL}/products/add`, { method: "POST", ... }),
  update: (id, data) => request(`${BASE_URL}/products/${id}`, { method: "PUT", ... }),
  remove: (id) => request(`${BASE_URL}/products/${id}`, { method: "DELETE" }),
};
```

## Deployment (nilai tambah)

Project siap di-deploy ke Vercel (direkomensikan untuk Next.js):

```bash
npx vercel
```

atau unggah ke GitHub lalu hubungkan repository ke Vercel/Netlify.

## Pengumpulan tes

Serahkan:
1. Link repository GitHub yang berisi source code ini.
2. Cara menjalankan project (lihat bagian "Cara menjalankan project" di atas).
3. (Opsional) Link deploy ke Vercel / Netlify.
