# CLA Web Developer — Vercel (Next.js)

Portfolio statis + serverless untuk deploy di **Vercel**. Konten di `src/data/content.ts` (edit lalu commit).

## Lokal

```bash
npm install
npm run dev
```

## Deploy Vercel

1. Push repo ini ke GitHub (mis. `cla-vercel`).
2. [vercel.com](https://vercel.com) → **Add New Project** → import repo.
3. Root Directory: folder proyek ini.
4. Environment: `NEXT_PUBLIC_SITE_URL=https://cla.deardale.web.id`
5. Deploy.

## Domain

Di Vercel → **Settings → Domains** → tambah `cla.deardale.web.id`.

Di DNS IDCloudHost (domain `deardale.web.id`):

| Tipe | Nama | Nilai |
|------|------|--------|
| **CNAME** | `cla` | `cname.vercel-dns.com` |

(Vercel akan menampilkan nilai pasti setelah domain ditambahkan—pakai yang mereka berikan.)

## Catatan

- Admin CMS Filament **tidak** ikut versi ini; untuk CMS gunakan repo Laravel `cla-portofolio`.
- Update WhatsApp/email di `src/data/content.ts` → `siteContact`.