// Data Materi Pembelajaran Agama Islam
const materiData = [
  {
    id: 1,
    kategori: "akidah",
    labelKategori: "Akidah",
    judul: "Rukun Iman yang Enam",
    ringkasan: "Pondasi keyakinan seorang Muslim yang wajib diimani dalam hati, diucapkan lisan, dan diamalkan.",
    konten: `
      <p>Rukun Iman merupakan dasar kepercayaan dalam Islam yang terdiri dari 6 perkara:</p>
      <ol>
        <li><strong>Iman kepada Allah SWT:</strong> Meyakini keesaan Allah sebagai Tuhan pencipta dan pengatur alam semesta.</li>
        <li><strong>Iman kepada Malaikat-malaikat Allah:</strong> Meyakini keberadaan malaikat sebagai makhluk gaib yang selalu taat kepada-Nya.</li>
        <li><strong>Iman kepada Kitab-kitab Allah:</strong> Meyakini kitab suci yang diturunkan Allah (Taurat, Zabur, Injil, dan Al-Qur'an sebagai penyempurna).</li>
        <li><strong>Iman kepada Rasul-rasul Allah:</strong> Meyakini para utusan Allah yang membawa risalah kebenaran, dimulai dari Nabi Adam AS hingga Nabi Muhammad SAW.</li>
        <li><strong>Iman kepada Hari Akhir (Kiamat):</strong> Meyakini bahwa kehidupan dunia akan berakhir dan terdapat hari pembalasan amal.</li>
        <li><strong>Iman kepada Qada dan Qadar:</strong> Meyakini ketetapan dan takdir Allah SWT baik maupun buruk disertai ikhtiar dan doa.</li>
      </ol>
    `
  },
  {
    id: 2,
    kategori: "ibadah",
    labelKategori: "Ibadah",
    judul: "Rukun Islam & Tata Cara Wudhu",
    ringkasan: "Lima pilar utama praktik keislaman serta panduan bersuci (wudhu) sebelum mendirikan sholat.",
    konten: `
      <p><strong>Lima Rukun Islam:</strong></p>
      <ol>
        <li>Mengucapkan dua kalimat syahadat.</li>
        <li>Mendirikan sholat wajib lima waktu.</li>
        <li>Menunaikan zakat.</li>
        <li>Berpuasa di bulan Ramadhan.</li>
        <li>Menunaikan ibadah haji bagi yang mampu.</li>
      </ol>
      <p><strong>Urutan Fardhu (Rukun) Wudhu:</strong></p>
      <ul>
        <li>Niat di dalam hati bersamaan saat membasuh wajah.</li>
        <li>Membasuh seluruh bagian wajah.</li>
        <li>Membasuh kedua tangan hingga siku.</li>
        <li>Mengusap sebagian kepala.</li>
        <li>Membasuh kedua kaki hingga mata kaki.</li>
        <li>Tertib (dilakukan secara berurutan).</li>
      </ul>
    `
  },
  {
    id: 3,
    kategori: "ibadah",
    labelKategori: "Ibadah",
    judul: "Bacaan Niat & Doa Iftitah Sholat",
    ringkasan: "Panduan bacaan pembuka setelah takbiratul ihram dalam ibadah sholat fardhu maupun sunnah.",
    konten: `
      <p>Setelah takbiratul ihram (<em>Allahu Akbar</em>), disunnahkan membaca doa iftitah sebelum Surah Al-Fatihah:</p>
      <div class="arabic-box">
        <p class="arabic-text">اللهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا</p>
        <p><em>"Allahu akbar kabiiraa walhamdulillaahi katsiiraa wa subhaanallaahi bukrataw wa ashiilaa."</em></p>
        <p><strong>Artinya:</strong> "Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, dan Maha Suci Allah pada waktu pagi dan petang."</p>
      </div>
    `
  },
  {
    id: 4,
    kategori: "alquran",
    labelKategori: "Al-Qur'an & Tajwid",
    judul: "Hukum Nun Sukun & Tanwin",
    ringkasan: "Mengenal 4 hukum bacaan dasar tajwid: Idzhar, Idgham, Iqlab, dan Ikhfa agar membaca Al-Qur'an lebih tartil.",
    konten: `
      <p>Ketika <strong>Nun Sukun (نْ)</strong> atau <strong>Tanwin (ـً ـٍ ـٌ)</strong> bertemu huruf hijaiyah, terbagi menjadi 4 hukum utama:</p>
      <ul>
        <li><strong>Idzhar Halqi (Jelas):</strong> Dibaca jelas tanpa dengung jika bertemu huruf <em>ء هـ ع ح غ خ</em>.</li>
        <li><strong>Idgham (Melebur):</strong> Terbagi menjadi <em>Idgham Bighunnah</em> (dengan dengung: <em>ي ن م و</em>) dan <em>Idgham Bilaghunnah</em> (tanpa dengung: <em>ل ر</em>).</li>
        <li><strong>Iqlab (Mengganti):</strong> Suara nun sukun/tanwin berubah menjadi mim (م) disertai dengung jika bertemu huruf <strong>ب</strong>.</li>
        <li><strong>Ikhfa Haqiqi (Samar):</strong> Dibaca samar-samar dengan dengung sepanjang 2 harakat jika bertemu sisa 15 huruf hijaiyah lainnya.</li>
      </ul>
    `
  },
  {
    id: 5,
    kategori: "alquran",
    labelKategori: "Al-Qur'an & Tajwid",
    judul: "Hukum Mad Thabi'i (Mad Asli)",
    ringkasan: "Memahami dasar pemanjangan harakat 2 ketukan saat membaca ayat-ayat suci Al-Qur'an.",
    konten: `
      <p><strong>Mad Thabi'i</strong> adalah memanjangkan suara bacaan sepanjang <strong>2 harakat (1 alif)</strong> apabila memenuhi salah satu dari tiga syarat berikut:</p>
      <ul>
        <li>Huruf berharakat <strong>Fathah</strong> diikuti huruf <strong>Alif (ا)</strong>.</li>
        <li>Huruf berharakat <strong>Kasrah</strong> diikuti huruf <strong>Ya Sukun (يْ)</strong>.</li>
        <li>Huruf berharakat <strong>Dhammah</strong> diikuti huruf <strong>Wawu Sukun (وْ)</strong>.</li>
      </ul>
      <p>Syarat tambahan: Tidak terdapat huruf hamzah atau sukun setelah huruf mad tersebut.</p>
    `
  },
  {
    id: 6,
    kategori: "doa",
    labelKategori: "Doa Harian",
    judul: "Doa Sebelum & Sesudah Belajar",
    ringkasan: "Amalan doa harian agar diberikan pemahaman yang luas dan ilmu yang bermanfaat.",
    konten: `
      <p><strong>Doa Sebelum Belajar:</strong></p>
      <div class="arabic-box">
        <p class="arabic-text">رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا</p>
        <p><em>"Rabbi zidnii 'ilmaa warzuqnii fahmaa."</em></p>
        <p><strong>Artinya:</strong> "Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan dan berilah aku pemahaman yang baik."</p>
      </div>
      <p><strong>Doa Kebaikan Dunia & Akhirat:</strong></p>
      <div class="arabic-box">
        <p class="arabic-text">رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ</p>
        <p><em>"Rabbanaa aatinaa fid-dunyaa hasanah wa fil-aakhirati hasanah wa qinaa 'adzaaban-naar."</em></p>
        <p><strong>Artinya:</strong> "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka."</p>
      </div>
    `
  }
];

// Data Kuis Interaktif
const quizData = [
  {
    pertanyaan: "Berapakah jumlah Rukun Iman dalam ajaran Islam?",
    opsi: ["4 perkara", "5 perkara", "6 perkara", "7 perkara"],
    jawaban: 2
  },
  {
    pertanyaan: "Hukum bacaan nun sukun (نْ) apabila bertemu dengan huruf Ba (ب) disebut...",
    opsi: ["Idzhar Halqi", "Iqlab", "Idgham Bilaghunnah", "Mad Thabi'i"],
    jawaban: 1
  },
  {
    pertanyaan: "Berapa harakat panjang bacaan Mad Thabi'i (Mad Asli)?",
    opsi: ["1 harakat", "2 harakat", "4 harakat", "6 harakat"],
    jawaban: 1
  },
  {
    pertanyaan: "Berikut ini yang BUKAN termasuk rukun wudhu adalah...",
    opsi: ["Membasuh wajah", "Mengusap sebagian kepala", "Berkumur-kumur", "Membasuh kaki hingga mata kaki"],
    jawaban: 2
  },
  {
    pertanyaan: "Kitab suci terakhir yang diturunkan Allah SWT sebagai penyempurna kitab-kitab sebelumnya adalah...",
    opsi: ["Taurat", "Zabur", "Injil", "Al-Qur'an"],
    jawaban: 3
  }
];

// Elemen DOM
const materiContainer = document.getElementById("materiContainer");
const categoryButtons = document.querySelectorAll(".cat-btn");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("materiModal");
const closeModalBtn = document.getElementById("closeModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

let activeCategory = "semua";

// Render Kartu Materi
function renderMateri() {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = materiData.filter((item) => {
    const matchCat = activeCategory === "semua" || item.kategori === activeCategory;
    const matchSearch =
      item.judul.toLowerCase().includes(keyword) ||
      item.ringkasan.toLowerCase().includes(keyword);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    materiContainer.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted);">Materi tidak ditemukan. Coba kata kunci lain.</p>`;
    return;
  }

  materiContainer.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <div>
          <span class="card-tag">${item.labelKategori}</span>
          <h3>${item.judul}</h3>
          <p>${item.ringkasan}</p>
        </div>
        <button class="card-btn" onclick="bukaMateri(${item.id})">Baca Materi</button>
      </article>
    `
    )
    .join("");
}

// Buka Modal Detail
window.bukaMateri = function (id) {
  const item = materiData.find((m) => m.id === id);
  if (!item) return;
  modalCategory.textContent = item.labelKategori;
  modalTitle.textContent = item.judul;
  modalBody.innerHTML = item.konten;
  modal.classList.add("open");
};

closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

// Event Filter Kategori & Pencarian
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMateri();
  });
});

searchInput.addEventListener("input", renderMateri);

// Logika Kuis Interaktif
let currentQuiz = 0;
let score = 0;

const quizCounter = document.getElementById("quizCounter");
const quizScore = document.getElementById("quizScore");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuizBtn = document.getElementById("nextQuizBtn");

function loadQuiz() {
  const q = quizData[currentQuiz];
  quizCounter.textContent = `Pertanyaan ${currentQuiz + 1} dari ${quizData.length}`;
  quizScore.textContent = `Skor: ${score}`;
  quizQuestion.textContent = q.pertanyaan;
  quizFeedback.textContent = "";
  nextQuizBtn.style.display = "none";

  quizOptions.innerHTML = q.opsi
    .map(
      (opsi, idx) =>
        `<button class="option-btn" onclick="pilihJawaban(${idx}, this)">${opsi}</button>`
    )
    .join("");
}

window.pilihJawaban = function (selectedIdx, btnEl) {
  const q = quizData[currentQuiz];
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  if (selectedIdx === q.jawaban) {
    btnEl.classList.add("correct");
    score += 20;
    quizScore.textContent = `Skor: ${score}`;
    quizFeedback.textContent = "MasyaAllah, jawaban benar!";
    quizFeedback.style.color = "#16a34a";
  } else {
    btnEl.classList.add("wrong");
    allBtns[q.jawaban].classList.add("correct");
    quizFeedback.textContent = "Kurang tepat, perhatikan jawaban yang benar.";
    quizFeedback.style.color = "#dc2626";
  }

  nextQuizBtn.textContent =
    currentQuiz < quizData.length - 1 ? "Pertanyaan Berikutnya" : "Lihat Hasil Akhir";
  nextQuizBtn.style.display = "inline-block";
};

nextQuizBtn.addEventListener("click", () => {
  currentQuiz++;
  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    quizQuestion.textContent = `Alhamdulillah! Kuis Selesai.`;
    quizOptions.innerHTML = `<p>Skor akhir Anda adalah <strong>${score} dari 100</strong>. Terus semangat menuntut ilmu!</p>`;
    quizFeedback.textContent = "";
    nextQuizBtn.textContent = "Ulangi Kuis";
    currentQuiz = -1;
  }
});

// Dark Mode & Mobile Menu
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Tahun Otomatis & Inisialisasi
document.getElementById("year").textContent = new Date().getFullYear();
renderMateri();
loadQuiz();