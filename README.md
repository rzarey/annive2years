# Dua Tahun Perjalanan Kita — Rey & Jeni

Situs kenangan interaktif 17 halaman (lima babak) berbentuk buku scrapbook di atas meja, dibangun dengan React, TypeScript, Vite, dan Tailwind CSS.

## Perintah Utama

```bash
npm install      # Pasang dependensi
npm run dev      # Jalankan server lokal di http://localhost:3000
npm test         # Jalankan seluruh unit test (tsx --test)
npm run lint     # Periksa tipe TypeScript (tsc --noEmit)
npm run build    # Buat production build ke folder dist/
```

## Struktur Proyek

```text
public/
├── assets/decor/   # 12 aset dekorasi PNG (pita, prangko, segel lilin, dll.)
├── audio/          # Musik latar (komang-raim-laode.mp3)
└── photos/         # Foto sampul dan galeri kenangan (cover-sampul.jpg, foto-01..08.jpg)

src/
├── components/     # Komponen UI buku, halaman tiap babak, & objek meja 3D
├── data/           # Data konten, tanggal, dan konfigurasi (anniversaryData.ts)
├── types/          # Definisi tipe TypeScript
├── utils/          # Utilitas audio, efek, penyimpanan catatan, & unit test
├── App.tsx         # Komponen utama aplikasi
└── index.css       # Tema, token warna, & animasi buku
```

## Konfigurasi Penting

- **Nomor WhatsApp:** Ganti nilai `WHATSAPP_NUMBER` di `src/data/anniversaryData.ts` dengan nomor tujuan (format internasional tanpa `+`, misalnya `6281234567890`) agar tombol kirim balasan mengarah ke nomor yang benar.

## Deploy ke Vercel

Proyek ini sudah dilengkapi `vercel.json` (framework `vite`, output `dist`, dan SPA rewrite ke `/index.html`):

1. Push repositori ke GitHub/GitLab/Bitbucket.
2. Impor repositori di dashboard [Vercel](https://vercel.com), atau jalankan `npx vercel --prod` dari root proyek.
3. Vercel otomatis mendeteksi `npm run build` dan menyajikan folder `dist/`.
