

const skills = [" ", " ", " ", "  ", "  ", " "];


const profile = {
  name: "Kelvin Winata Putra",
  role: "Developer",
  photo: "assets/images/foto.png",
  number: "081774149201",
  fields: [
    ["Tempat, lahir", "Tangerang, 2 Juli 2007"],
    ["Domisili", "Kota Tangerang, Banten"],
    ["Status", "Mahasiswa"],
    ["Fokus", "Web & Game Development"],
    ["Email", "kelvinwinataputra52@gmail.com"]
  ]
};

const education = [
  { title: "Universitas Raharja", place: "S1 Teknik Informatika", year: "2025 – sekarang", note: "Mempelajari pemrograman, struktur data, basis data, dan pengembangan web." },
  { title: "SMA Muhammadiyah 2", place: "Jurusan Ilmu Pengetahuan Sosial", year: "2022 – 2025", note: "Mempelajari ekonomi, sosiologi, dan geografi, serta mengasah komunikasi dan analisis." },
  { title: "SMP 18 Kota Tangerang", place: "Sekolah Menengah Pertama", year: "2019 – 2022", note: "Memperdalam pengetahuan umum serta melatih kedisiplinan dan kerja sama tim." },
  { title: "SDN CIMAK", place: "Sekolah Dasar", year: "2013 – 2019", note: "Membangun dasar membaca, menulis, berhitung, dan pembentukan karakter." },
];


const experience = [
  { title: "Game Server Developer", place: "Akara State Roleplay", year: "2024", note: "Membuat fitur dan memperbaiki script game yang berbahasa lua." },
  { title: "Freelance Developer", place: "Mandiri", year: "2023 – sekarang", note: "Mengerjakan website untuk komunitas." }
];


const learning = [
  { name: "HTML", level: "Menegah", desc: "Bahasa markup untuk menyusun struktur halaman web: judul, paragraf, gambar, tautan, dan formulir.", use: ["Kerangka semua halaman web", "Aksesibilitas dan SEO dasar"], now: "Elemen semantik seperti section dan article." },
  { name: "CSS", level: "Menengah", desc: "Bahasa untuk mengatur tampilan: warna, tata letak, animasi, dan responsivitas.", use: ["Desain responsif dengan Grid dan Flexbox", "Efek visual seperti glassmorphism"], now: "Animasi dan container query." },
  { name: "JavaScript", level: "Menengah", desc: "Bahasa pemrograman yang membuat halaman web interaktif langsung di browser.", use: ["Interaksi dan animasi halaman", "Aplikasi web dan API"], now: "Async/await, fetch API, dan modul ES." },
  { name: "Python", level: "Menengah", desc: "Bahasa serbaguna dengan sintaks ringkas dan mudah dibaca.", use: ["Otomasi dan skrip", "Analisis data", "Backend web"], now: "Pengolahan data dan pembuatan API sederhana." },
  { name: "PHP", level: "Menengah", desc: "Bahasa sisi server yang banyak dipakai untuk membangun situs dinamis dan terhubung ke basis data.", use: ["Backend situs web", "Sistem login dan CRUD", "Framework seperti Laravel"], now: "Koneksi MySQL dan dasar Laravel." },
  { name: "Lua", level: "Pemula", desc: "Bahasa skrip yang ringan dan cepat, sering dipakai di dalam game dan aplikasi lain.", use: ["Scripting game", "Konfigurasi aplikasi", "Sistem tertanam"], now: "Tabel, fungsi, dan scripting game dasar." }
];


const projects = [
  { title: "Program Sistem Reservasi Hotel", cat: "Web", desc: "Sistem reservasi hotel berbasis Software java yang minimalis.", img: "assets/images/hotel.png", link: "https://github.com/kelvinputrawinata/sistemreservasihotel", c: ["#2f6bff", "#18c9a5"] },
  { title: "Sistem Gudang", cat: "Web", desc: "Sistem gudang berbasis web untuk manajemen inventaris.", img: "assets/images/gudang.png", link: "https://inventaris-kappa.vercel.app/", c: ["#ff6fa5", "#ffb55e"] },
  { title: "Script Game Server", cat: "Game", desc: "Script untuk server game.", img: "assets/images/game.png", link: "https://github.com/juliusdrmwn", c: ["#7a5cff", "#2fd0ff"] },
  { title: "Sistem Absensi", cat: "Web", desc: "Sistem absensi online dengan rekap otomatis.", img: "assets/images/absensi.png", link: "#", c: ["#18c9a5", "#2f6bff"] },
];


const certificates = [
  { title: "Sertifikat IICRO", cat: "Sertifikat", desc: "Universitas Raharja & Indonesian Lecturers Associations   · 2026", img: "assets/images/iicro.jpg", link: "", c: ["#2f6bff", "#7ee0c9"] },
  { title: "Sertifikat Semnas Himtif", cat: "Sertifikat", desc: "Himpunan Mahasiswa Teknik Informatika · 2026", img: "assets/images/himtif1.png", link: "", c: ["#7a5cff", "#2fd0ff"] },
  { title: "Sertifikat Seminar Himtif", cat: "Sertifikat", desc: "Himpunan Mahasiswa Teknik Informatika · 2026", img: "assets/images/himtif2.png", link: "", c: ["#ffb55e", "#ff6fa5"] },
];


const playlist = [
  { title: "BANGUN PEMUDI PEMUDA", src: "assets/music/BANGUN PEMUDI PEMUDA.mp3" },
  { title: "Mars Universitas Raharja", src: "assets/music/Mars Universitas Raharja.mp3" }
];



const $ = (id) => document.getElementById(id);
$("year").textContent = new Date().getFullYear();
$("skills").innerHTML = skills.map((s) => `<li>${s}</li>`).join("");


$("idName").textContent = profile.name;
$("idRole").textContent = profile.role;
$("idNumber").textContent = profile.number;
$("idFields").innerHTML = profile.fields.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
const initials = profile.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const photoBox = $("idPhoto");
const pic = new Image();
pic.alt = "Foto " + profile.name;
pic.onload = () => { photoBox.innerHTML = ""; photoBox.appendChild(pic); };
pic.onerror = () => { photoBox.innerHTML = `<span>${initials}</span>`; };
photoBox.innerHTML = `<span>${initials}</span>`;
pic.src = profile.photo;


const card = $("idCard");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`;
    card.style.setProperty("--mx", x * 100 + "%");
    card.style.setProperty("--my", y * 100 + "%");
  });
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
}

const tl = (a) => a.map((x) => `<li><b>${x.title}</b><span>${x.place} · ${x.year}</span><p>${x.note}</p></li>`).join("");
$("eduList").innerHTML = tl(education);
$("expList").innerHTML = tl(experience);
$("learnList").innerHTML = learning.map((l, i) => `<button class="lang" data-i="${i}">${l.name}</button>`).join("");

const langModal = $("langModal");
const closeLang = () => (langModal.hidden = true);
$("learnList").addEventListener("click", (e) => {
  const b = e.target.closest(".lang");
  if (!b) return;
  const l = learning[+b.dataset.i];
  $("lgName").textContent = l.name;
  $("lgLevel").textContent = "Level: " + l.level;
  $("lgDesc").textContent = l.desc;
  $("lgUse").innerHTML = l.use.map((u) => `<li>${u}</li>`).join("");
  $("lgNow").textContent = l.now;
  langModal.hidden = false;
  $("lgClose").focus();
});
$("lgClose").onclick = closeLang;
langModal.addEventListener("click", (e) => { if (e.target === langModal) closeLang(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLang(); });


function thumb(p) {
  if (p.img) return `<img class="thumb" src="${p.img}" alt="${p.title}" loading="lazy">`;
  return `<div class="thumb" style="background:linear-gradient(135deg,${p.c[0]},${p.c[1]})">${p.title.charAt(0)}</div>`;
}

let lbList = [], lbOpts = {}, current = 0;

function openLightbox(list, i, opts) {
  lbList = list; lbOpts = opts;
  current = (i + list.length) % list.length;
  const p = list[current];
  $("lbImg").className = "lb-img" + (opts.doc ? " doc" : "");
  $("lbImg").innerHTML = thumb(p);
  $("lbTitle").textContent = p.title;
  $("lbDesc").textContent = p.desc;
  const link = $("lbLink");
  link.textContent = opts.linkText;
  link.href = p.link || "#";
  link.hidden = !p.link || p.link === "#";
  $("lightbox").hidden = false;
}
const closeLb = () => ($("lightbox").hidden = true);
$("lbClose").onclick = closeLb;
$("lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLb(); });
$("lbPrev").onclick = () => openLightbox(lbList, current - 1, lbOpts);
$("lbNext").onclick = () => openLightbox(lbList, current + 1, lbOpts);
document.addEventListener("keydown", (e) => {
  if ($("lightbox").hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") $("lbPrev").click();
  if (e.key === "ArrowRight") $("lbNext").click();
});

function makeGallery(data, filtersEl, gridEl, opts) {
  let active = "Semua", visible = [];
  const cats = ["Semua", ...new Set(data.map((p) => p.cat))];
  filtersEl.innerHTML = cats.map((c) => `<button class="${c === active ? "on" : ""}" data-c="${c}">${c}</button>`).join("");
  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    active = b.dataset.c;
    [...filtersEl.children].forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  function render() {
    visible = data.filter((p) => active === "Semua" || p.cat === active);
    gridEl.innerHTML = visible.map((p, i) => `
      <button class="card glass" data-i="${i}">
        <div class="thumbwrap${opts.doc ? " doc" : ""}">${thumb(p)}</div>
        <h3>${p.title}</h3><p>${opts.sub(p)}</p>
      </button>`).join("");
  }
  gridEl.addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (c) openLightbox(visible, +c.dataset.i, opts);
  });
  render();
}

makeGallery(projects, $("filters"), $("gallery"), { linkText: "Buka project", sub: (p) => p.cat });
makeGallery(certificates, $("docFilters"), $("docGallery"), { linkText: "Lihat dokumen", doc: true, sub: (p) => p.desc });


const audio = $("audio");
let idx = 0;

function load(i) {
  idx = (i + playlist.length) % playlist.length;
  audio.src = playlist[idx].src;
  $("pTitle").textContent = playlist[idx].title;
  $("pFill").style.width = "0";
}
function play() {
  audio.play().then(() => {
    $("pPlay").textContent = "⏸";
    $("player").classList.add("playing");
  }).catch(() => {
    $("pTitle").textContent = playlist[idx].title + " (file tidak ditemukan)";
  });
}
function pause() {
  audio.pause();
  $("pPlay").textContent = "▶";
  $("player").classList.remove("playing");
}
const fmt = (s) => (isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00");

$("pPlay").onclick = () => (audio.paused ? play() : pause());
$("pNext").onclick = () => { const was = !audio.paused; load(idx + 1); if (was) play(); };
$("pPrev").onclick = () => { const was = !audio.paused; load(idx - 1); if (was) play(); };
$("pVol").oninput = (e) => (audio.volume = e.target.value);
audio.volume = 0.05;
audio.addEventListener("timeupdate", () => {
  $("pFill").style.width = (audio.currentTime / audio.duration || 0) * 100 + "%";
  $("pCur").textContent = fmt(audio.currentTime);
});
audio.addEventListener("loadedmetadata", () => ($("pDur").textContent = fmt(audio.duration)));
audio.addEventListener("ended", () => { load(idx + 1); play(); });
$("pBar").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
});
load(0);
