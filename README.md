# SIMPATIK for Website

Frontend demo website publik SMP Islam Al-Wasi'.

## Status
- Mode: DEMO / pratinjau desain.
- Konten contoh diberi label DEMO dan belum menjadi publikasi resmi.
- Data identitas sekolah yang sudah diverifikasi digunakan untuk nama sekolah, NPSN, alamat, telepon, dan email.
- Foto yang digunakan saat ini adalah foto ilustrasi dari Unsplash, bukan dokumentasi sekolah.
- Belum terhubung ke Supabase dan belum memiliki CMS.

## Pages
- `index.html`: Beranda.
- `profil.html`: Profil Sekolah (sebagian konten masih demo).\n- `berita.html`: Berita & Pengumuman (konten demo).\n- `akademik.html`: Akademik dan program (konten demo).\n- `galeri.html`: Galeri foto ilustrasi.\n- `prestasi.html`: Prestasi (konten demo).\n- `spmb.html`: Informasi SPMB dan tautan layanan pendaftaran.\n- `kontak.html`: Kontak dan formulir demo berbasis email.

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
