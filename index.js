"use strict";

/* =====================================================
   DATA — ubah isi bagian ini dengan data pribadimu
   ===================================================== */
const profil = {
  namaDepan: "Gala",
  namaLengkap: "Gala Genta Ramadhan",
  peran: "siswa smk yang sedang belajar HTML, CSS, dan JavaScript.",
  tentang:
    "Saya Gala Genta Ramadhan. Saya sedang belajar membuat website dari dasar, mulai dari struktur HTML, tampilan dengan CSS, sampai interaksi dengan JavaScript.",
  email: "galaagakhitam@gmail.com", // ganti dengan email aktif
};

const keahlian = [
  "HTML dasar",
  "javaScript dasar",
  "Css dasar",
];

const proyek = [
  {
    judul: "Portofolio Pribadi",
    deskripsi: "Website perkenalan diri dengan menu mobile, mode gelap, dan data yang dibuat dari JavaScript.",
    teknologi: ["HTML", "CSS", "JavaScript"],
    status: "Selesai",
  },
  {
    judul: "Sapaan yang mengikutin jam",
    deskripsi: "saya mengganti nya dengan jam yang otomatis, yang mengikutin waktu sekarang.",
    teknologi: ["Function", "Event"],
    status: "Selesai",
  },
  {
    judul: "Form Kontak dengan Validasi",
    deskripsi: "Form yang menolak input kosong atau email yang belum benar tanpa memuat ulang halaman.",
    teknologi: ["DOM", "Regex"],
    status: "Selesai",
  },
];

// Contoh jam yang dipakai tombol sapaan
const contohJam = [6, 13, 16, 20];

/* =====================================================
   FUNCTION
   ===================================================== */
function buatSapaan(jam) {
  if (jam >= 4 && jam < 11) return { sapaan: "Selamat pagi", waktu: "Pagi" };
  if (jam >= 11 && jam < 15) return { sapaan: "Selamat siang", waktu: "Siang" };
  if (jam >= 15 && jam < 18) return { sapaan: "Selamat sore", waktu: "Sore" };
  return { sapaan: "Selamat malam", waktu: "Malam" };
}

function formatJam(jam) {
  return String(jam).padStart(2, "0") + ".00";
}

const el = (id) => document.getElementById(id);

function tampilkanSapaan(jam) {
  const hasil = buatSapaan(jam);
  el("sapaan").textContent = hasil.sapaan + ", saya";
  el("jamContoh").textContent = formatJam(jam);
  el("waktuNama").textContent = hasil.waktu;
}

function isiProfil() {
  document.title = profil.namaLengkap + " | Portofolio";
  el("namaLengkap").textContent = profil.namaLengkap;
  el("namaFooter").textContent = profil.namaLengkap;
  el("peran").textContent = profil.peran;
  el("tentangTeks").textContent = profil.tentang;
  const emailLink = el("emailLink");
  emailLink.textContent = profil.email;
  emailLink.href = "mailto:" + profil.email;
  el("tahun").textContent = new Date().getFullYear();
}

function gambarKeahlian() {
  const daftar = el("daftarKeahlian");
  daftar.innerHTML = "";
  keahlian.forEach((nama) => {
    const li = document.createElement("li");
    li.textContent = nama;
    daftar.appendChild(li);
  });
}

function gambarProyek() {
  const wadah = el("daftarProyek");
  wadah.innerHTML = "";
  proyek.forEach((item) => {
    const kartu = document.createElement("article");
    kartu.className = "kartu";

    const judul = document.createElement("h3");
    judul.className = "kartu__judul";
    judul.textContent = item.judul;

    const deskripsi = document.createElement("p");
    deskripsi.className = "kartu__deskripsi";
    deskripsi.textContent = item.deskripsi;

    const tag = document.createElement("ul");
    tag.className = "kartu__tag";
    item.teknologi.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      tag.appendChild(li);
    });

    const status = document.createElement("p");
    status.className = "kartu__status";
    status.textContent = item.status;

    kartu.append(judul, deskripsi, tag, status);
    wadah.appendChild(kartu);
  });
}

/* =====================================================
   TOMBOL SAPAAN
   ===================================================== */
let indeksJam = -1; // -1 = pakai jam sebenarnya saat halaman dibuka

function mulaiSapaan() {
  function ubah(id, teks) {
    const node = el(id);
    if (node.textContent !== teks) node.textContent = teks;
  }

  function perbarui() {
    const sekarang = new Date();
    const jam = sekarang.getHours();
    const menit = sekarang.getMinutes();
    const hasil = buatSapaan(jam);

    ubah("sapaan", hasil.sapaan + ", saya");
    ubah("jamContoh", String(jam).padStart(2, "0") + "." + String(menit).padStart(2, "0"));
    ubah("waktuNama", hasil.waktu);
  }

  perbarui();
  setInterval(perbarui, 1000); // cek ulang setiap detik
}

/* =====================================================
   MENU MOBILE
   ===================================================== */
function aturMenu() {
  const tombol = el("tombolMenu");
  const menu = el("menu");

  function setMenu(buka) {
    menu.classList.toggle("terbuka", buka);
    tombol.setAttribute("aria-expanded", String(buka));
    tombol.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
  }

  tombol.addEventListener("click", () => setMenu(!menu.classList.contains("terbuka")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
}

/* =====================================================
   MODE GELAP
   ===================================================== */
function aturTema() {
  const tombol = el("tombolTema");
  const akar = document.documentElement;

  function terapkan(gelap) {
    if (gelap) akar.setAttribute("data-tema", "gelap");
    else akar.removeAttribute("data-tema");
    tombol.setAttribute("aria-pressed", String(gelap));
    tombol.setAttribute("aria-label", gelap ? "Aktifkan mode terang" : "Aktifkan mode gelap");
  }

  let tersimpan = null;
  try { tersimpan = localStorage.getItem("tema"); } catch (e) { /* abaikan */ }

  const awalGelap = tersimpan
    ? tersimpan === "gelap"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  terapkan(awalGelap);

  tombol.addEventListener("click", () => {
    const gelap = akar.getAttribute("data-tema") !== "gelap";
    terapkan(gelap);
    try { localStorage.setItem("tema", gelap ? "gelap" : "terang"); } catch (e) { /* abaikan */ }
  });
}

/* =====================================================
   FORM KONTAK
   ===================================================== */
function aturForm() {
  const form = el("formKontak");
  const status = el("statusForm");
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const aturan = [
    {
      input: el("inputNama"), error: el("errNama"),
      cek: (v) => (v === "" ? "Nama wajib diisi." : v.length < 2 ? "Nama minimal 2 huruf." : ""),
    },
    {
      input: el("inputEmail"), error: el("errEmail"),
      cek: (v) => (v === "" ? "Email wajib diisi." : !polaEmail.test(v) ? "Format email belum benar. Contoh: nama@email.com" : ""),
    },
    {
      input: el("inputPesan"), error: el("errPesan"),
      cek: (v) => (v === "" ? "Pesan wajib diisi." : v.length < 10 ? "Pesan minimal 10 karakter." : ""),
    },
  ];

  function validasi(a) {
    const pesan = a.cek(a.input.value.trim());
    a.error.textContent = pesan;
    a.input.closest(".field").classList.toggle("field--salah", pesan !== "");
    a.input.setAttribute("aria-invalid", String(pesan !== ""));
    return pesan === "";
  }

  aturan.forEach((a) => {
    a.input.addEventListener("blur", () => validasi(a));
    a.input.addEventListener("input", () => {
      if (a.error.textContent) validasi(a);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // halaman tidak dimuat ulang
    status.textContent = "";

    const hasil = aturan.map(validasi);
    const pertamaSalah = aturan.find((_, i) => !hasil[i]);

    if (pertamaSalah) {
      pertamaSalah.input.focus();
      return;
    }

    const nama = el("inputNama").value.trim();
    status.textContent = "Terima kasih, " + nama + ". Pesanmu sudah siap dikirim.";
    form.reset();
  });
}

/* =====================================================
   SUARA
   ===================================================== */

   function aturSuara() {
  const tombol = el("tombolSuara");
  let aktif = false; // suara mati sebagai bawaan
  let ctx = null;

  function bunyi(frekuensi, durasi) {
    if (!aktif) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = frekuensi;
      gain.gain.setValueAtTime(0.08, ctx.currentTime); // volume kecil
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durasi);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + durasi);
    } catch (e) { /* abaikan */ }
  }

  // suara saat diklik (tombol suara sendiri dikecualikan)
  document.querySelectorAll(".tombol, .ikon-tombol:not(#tombolSuara), .menu a, .sosial a").forEach((n) => {
    n.addEventListener("click", () => bunyi(660, 0.12));
  });

  // suara halus saat kursor menyentuh kartu
  document.querySelectorAll(".kartu, .fakta__item, .jam-kartu, .foto-profil").forEach((n) => {
    n.addEventListener("mouseenter", () => bunyi(440, 0.06));
  });

  // tombol hidup/mati suara
  tombol.addEventListener("click", () => {
    aktif = !aktif;
    tombol.textContent = aktif ? "🔊" : "🔇";
    tombol.setAttribute("aria-pressed", String(aktif));
    tombol.setAttribute("aria-label", aktif ? "Matikan suara" : "Nyalakan suara");
    if (aktif) bunyi(660, 0.12);
  });
}


  // }
/* =====================================================
   MULAI
   ===================================================== */
isiProfil();
gambarKeahlian();
gambarProyek();
aturSuara();
mulaiSapaan();
aturMenu();
aturTema();
aturForm();