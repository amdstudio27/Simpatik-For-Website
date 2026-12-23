# SIMPATIK for Website

Frontend demo website publik SMP Islam Al-Wasi'.

## Status
- Mode: DEMO / pratinjau desain.
- Halaman non-berita masih memuat sebagian konten demo; artikel Hari Pramuka ke-65 Tahun 2026 sudah dipublikasikan sebagai berita sekolah.
- Data identitas sekolah yang sudah diverifikasi digunakan untuk nama sekolah, NPSN, alamat, telepon, dan email.
- Artikel Hari Pramuka menggunakan empat foto dokumentasi sekolah yang diunggah ke folder `assets`; beberapa halaman lain masih menggunakan foto ilustrasi.
- Belum terhubung ke Supabase dan belum memiliki CMS.

## Pages
- `index.html`: Beranda, termasuk berita terbaru.
- `profil.html`: Profil Sekolah (sebagian konten masih demo).\n- `berita.html`: Daftar berita sekolah.
- `berita-hari-pramuka-65-2026.html`: Artikel peringatan Hari Pramuka ke-65 Tahun 2026.\n- `akademik.html`: Akademik dan program (konten demo).\n- `galeri.html`: Galeri foto ilustrasi.\n- `prestasi.html`: Prestasi (konten demo).\n- `spmb.html`: Informasi SPMB dan tautan layanan pendaftaran.\n- `kontak.html`: Kontak dan formulir demo berbasis email.

## Run locally
Buka `index.html` melalui static server, misalnya:
```bash
python -m http.server 8000
```
Lalu buka `http://localhost:8000`.

## Next implementation stages
1. Verifikasi seluruh data demo dengan pihak sekolah.
2. Halaman Berita, Akademik, Galeri, Prestasi, SPMB, dan Kontak sudah dibuat sebagai pratinjau demo.
3. Integrasikan CMS admin ke SIMPATIK Utama setelah audit akses admin dan keamanan database diselesaikan.
4. Rancang tabel website dan kebijakan RLS terpisah setelah audit keamanan disetujui.
5. Aktifkan hosting produksi setelah pengujian dan penetapan domain.

Jangan masukkan data pribadi siswa ke website publik.
