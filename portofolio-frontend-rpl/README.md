# Portofolio Frontend Developer (Lulusan SMK RPL)

## Struktur
```
portofolio-frontend-rpl/
  index.html        isi halaman
  css/style.css     tampilan (warna ada di bagian :root)
  js/main.js        formulir kontak (ganti EMAIL_TUJUAN di baris pertama)
  images/           taruh foto-profil.jpg di sini
```

## Menjalankan di VS Code
1. File > Open Folder, pilih folder `portofolio-frontend-rpl`.
2. Pasang ekstensi **Live Server** (VS Code akan menyarankannya otomatis).
3. Klik kanan `index.html` > **Open with Live Server**.

## Yang perlu diganti
- `Nama Anda`, `[tahun lulus]`, bagian PKL dan sertifikat di `index.html`.
- Empat proyek contoh di `index.html`, beserta tautan `href="#"`.
- `EMAIL_TUJUAN` di `js/main.js` (juga mengisi tautan surel di halaman).
- Foto: `images/foto-profil.jpg`.

## Formulir kontak
Pesan dikirim lewat FormSubmit.co ke surel Anda. Kirim satu pesan percobaan,
lalu klik tautan aktivasi yang masuk ke surel Anda (cek folder spam).
Pesan berikutnya langsung masuk ke inbox. Formulir tidak bekerja jika
`index.html` diklik dua kali dari komputer; gunakan Live Server atau hosting.
