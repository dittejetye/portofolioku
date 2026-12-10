// GANTI dengan alamat surel Anda. Semua pesan dari formulir akan masuk ke sini.
const EMAIL_TUJUAN = "halo@contoh.com";

// Isi tautan surel di halaman otomatis dari EMAIL_TUJUAN
const tautanSurel = document.getElementById("tautan-surel");
if (tautanSurel) {
  tautanSurel.href = "mailto:" + EMAIL_TUJUAN;
  tautanSurel.textContent = EMAIL_TUJUAN;
}

const form = document.getElementById("form-kontak");
const tombol = document.getElementById("tombol-kirim");
const status = document.getElementById("status-kirim");

function tampilkan(teks, jenis) {
  status.className = "status-kirim " + jenis;
  status.textContent = teks;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  const nama = (data.nama || "").trim();
  const surel = (data.email || "").trim();
  const pesan = (data.pesan || "").trim();

  if (!nama || !surel || !pesan) {
    tampilkan("Isi nama, surel, dan pesan terlebih dahulu.", "gagal");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(surel)) {
    tampilkan("Alamat surel belum benar. Contoh: nama@email.com", "gagal");
    return;
  }
  // Bot mengisi kolom jebakan: pura-pura berhasil, tidak mengirim apa pun
  if (data._honey) {
    tampilkan("Terima kasih! Pesan Anda sudah terkirim.", "sukses");
    form.reset();
    return;
  }

  tombol.disabled = true;
  tombol.textContent = "Mengirim...";
  tampilkan("", "");

  try {
    const res = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(EMAIL_TUJUAN), {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: nama,
        email: surel,
        message: pesan,
        _subject: "Pesan baru dari portofolio: " + nama,
        _template: "table"
      })
    });
    const hasil = await res.json();
    if (!res.ok || String(hasil.success) !== "true") throw new Error(hasil.message || "gagal");

    tampilkan("Terima kasih! Pesan Anda sudah terkirim dan akan segera saya balas.", "sukses");
    form.reset();
  } catch (err) {
    status.className = "status-kirim gagal";
    status.textContent = "Pesan belum terkirim. Coba lagi, atau kirim langsung ke ";
    const tautan = document.createElement("a");
    tautan.href = "mailto:" + EMAIL_TUJUAN;
    tautan.textContent = EMAIL_TUJUAN;
    status.append(tautan, ".");
  } finally {
    tombol.disabled = false;
    tombol.textContent = "Kirim pesan";
  }
});
