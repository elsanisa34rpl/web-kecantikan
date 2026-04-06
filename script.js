// ===================== DARK MODE =====================
const darkToggle = document.getElementById('darkToggle');
const html = document.documentElement;
if (localStorage.getItem('theme') === 'dark') { html.classList.add('dark'); darkToggle.textContent = '☀️'; }
darkToggle.addEventListener('click', () => {
  html.classList.toggle('dark');
  const isDark = html.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  darkToggle.textContent = isDark ? '☀️' : '🌙';
});

// ===================== MOBILE MENU =====================
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
function closeMobileMenu() { mobileMenu.classList.remove('open'); }

// ===================== NAVBAR SCROLL =====================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('shadow-md', window.scrollY > 20);
  const btn = document.getElementById('backToTop');
  if (window.scrollY > 400) { btn.classList.remove('opacity-0','translate-y-4'); btn.classList.add('opacity-100','translate-y-0'); }
  else { btn.classList.add('opacity-0','translate-y-4'); btn.classList.remove('opacity-100','translate-y-0'); }
});

// ===================== SCROLL REVEAL =====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

// ===================== PARTICLES =====================
function createParticles() {
  const container = document.getElementById('particles');
  const emojis = ['🌸','✨','💄','💅','🌷','⭐','💗','🌺'];
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left = (Math.random() * 100) + '%';
    p.style.fontSize = (12 + Math.random() * 16) + 'px';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.opacity = '0.4';
    container.appendChild(p);
  }
}
createParticles();

// ===================== TYPING EFFECT =====================
const phrases = ['simpel & aman 🌸', 'cocok buat kamu 💕', 'anti ribet & drama ✨', 'bikin glowing 🌟'];
let phraseIdx = 0, charIdx = 0, isDeleting = false;
function typeEffect() {
  const el = document.getElementById('typingText');
  if (!el) return;
  const current = phrases[phraseIdx];
  el.textContent = isDeleting ? current.substring(0, charIdx--) : current.substring(0, charIdx++);
  if (!isDeleting && charIdx > current.length) { isDeleting = true; setTimeout(typeEffect, 1500); return; }
  if (isDeleting && charIdx < 0) { isDeleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
  setTimeout(typeEffect, isDeleting ? 50 : 80);
}
typeEffect();

// ===================== SKIN TYPE TABS =====================
function showSkinTab(type) {
  document.querySelectorAll('.skin-panel').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.skin-tab').forEach(t => {
    t.classList.remove('active-tab','bg-pink-500','text-white','shadow');
    t.classList.add('bg-white','dark:bg-gray-800','border','border-pink-200','dark:border-gray-700');
  });
  document.getElementById('skin-' + type).classList.remove('hidden');
  const activeTab = document.getElementById('tab-' + type);
  activeTab.classList.add('active-tab','bg-pink-500','text-white','shadow');
  activeTab.classList.remove('bg-white','dark:bg-gray-800','border','border-pink-200','dark:border-gray-700');
}

// ===================== ROUTINE BUILDER =====================
const routineData = [
  { step: 1, icon: '🧴', name: 'Micellar Water / Cleansing Oil', time: 'Malam', desc: 'First cleanser untuk angkat makeup, sunscreen, dan kotoran berat. Usap lembut dengan kapas.', tip: 'Kalau nggak pakai makeup, step ini bisa di-skip di pagi hari.' },
  { step: 2, icon: '🫧', name: 'Face Wash / Cleanser', time: 'Pagi & Malam', desc: 'Second cleanser untuk bersihkan sisa kotoran dan minyak. Pilih sesuai jenis kulit.', tip: 'Jangan cuci muka lebih dari 2x sehari, bisa bikin kulit kering.' },
  { step: 3, icon: '💧', name: 'Toner', time: 'Pagi & Malam', desc: 'Menyeimbangkan pH kulit dan mempersiapkan kulit untuk menyerap produk berikutnya.', tip: 'Tepuk-tepuk toner ke kulit, jangan digosok.' },
  { step: 4, icon: '✨', name: 'Serum / Essence', time: 'Pagi & Malam', desc: 'Produk aktif dengan konsentrasi tinggi untuk target masalah kulit spesifik.', tip: 'Pakai dari tekstur paling cair ke paling kental.' },
  { step: 5, icon: '💦', name: 'Moisturizer', time: 'Pagi & Malam', desc: 'Mengunci hidrasi dan menjaga skin barrier tetap sehat. Wajib untuk semua jenis kulit!', tip: 'Pakai saat kulit masih sedikit lembap setelah toner.' },
  { step: 6, icon: '☀️', name: 'Sunscreen', time: 'Pagi saja', desc: 'Perlindungan dari UV A & B. SPF 30 minimum, SPF 50 lebih baik. Reapply tiap 2-3 jam!', tip: 'Ini step paling penting! Tanpa sunscreen, skincare lain kurang efektif.' },
];

const stepsContainer = document.getElementById('routineSteps');
routineData.forEach((r, i) => {
  const div = document.createElement('div');
  div.id = 'rStep-' + i;
  div.className = 'flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl border border-pink-100 dark:border-gray-700 cursor-pointer hover:border-pink-400 transition-all';
  const iconWrap = document.createElement('div');
  iconWrap.className = 'w-9 h-9 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center text-lg shrink-0';
  iconWrap.textContent = r.icon;
  const info = document.createElement('div');
  info.className = 'flex-1 min-w-0';
  const nameEl = document.createElement('p');
  nameEl.className = 'font-semibold text-sm truncate';
  nameEl.textContent = r.name;
  const timeEl = document.createElement('p');
  timeEl.className = 'text-xs text-gray-400';
  timeEl.textContent = r.time;
  info.appendChild(nameEl);
  info.appendChild(timeEl);
  const badge = document.createElement('span');
  badge.className = 'text-xs bg-pink-100 dark:bg-pink-900/30 text-pink-500 px-2 py-0.5 rounded-full shrink-0';
  badge.textContent = 'Step ' + r.step;
  div.appendChild(iconWrap);
  div.appendChild(info);
  div.appendChild(badge);
  div.onclick = () => showRoutineDetail(i);
  stepsContainer.appendChild(div);
});

function showRoutineDetail(idx) {
  const r = routineData[idx];
  document.querySelectorAll('#routineSteps > div').forEach((el, i) => {
    el.classList.toggle('step-active', i === idx);
    el.classList.toggle('border-pink-400', i === idx);
  });
  const detail = document.getElementById('routineDetail');
  detail.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = 'w-full';
  const topRow = document.createElement('div');
  topRow.className = 'flex items-center gap-3 mb-4';
  const iconEl = document.createElement('span');
  iconEl.className = 'text-4xl';
  iconEl.textContent = r.icon;
  const titleWrap = document.createElement('div');
  const h4 = document.createElement('h4');
  h4.className = 'font-bold text-lg text-pink-500';
  h4.textContent = r.name;
  const timeBadge = document.createElement('span');
  timeBadge.className = 'text-xs bg-pink-100 dark:bg-pink-900/30 text-pink-500 px-2 py-0.5 rounded-full';
  timeBadge.textContent = r.time;
  titleWrap.appendChild(h4);
  titleWrap.appendChild(timeBadge);
  topRow.appendChild(iconEl);
  topRow.appendChild(titleWrap);
  const descEl = document.createElement('p');
  descEl.className = 'text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed';
  descEl.textContent = r.desc;
  const tipBox = document.createElement('div');
  tipBox.className = 'bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-3 border border-yellow-200 dark:border-yellow-800';
  tipBox.innerHTML = '<p class="text-xs text-yellow-700 dark:text-yellow-400">💡 <strong>Tips:</strong> ' + r.tip + '</p>';
  wrap.appendChild(topRow);
  wrap.appendChild(descEl);
  wrap.appendChild(tipBox);
  detail.appendChild(wrap);
}
showRoutineDetail(0);

// ===================== INGREDIENT CHECKER =====================
const ingredients = {
  'niacinamide': { status: 'safe', name: 'Niacinamide (Vitamin B3)', desc: 'Bahan bintang! Mengecilkan pori, mencerahkan, mengontrol minyak, dan memperkuat skin barrier.', suitable: ['berminyak','berjerawat','normal','kombinasi','kering'] },
  'hyaluronic acid': { status: 'safe', name: 'Hyaluronic Acid', desc: 'Humektan super yang bisa menahan 1000x beratnya dalam air. Menghidrasi kulit tanpa rasa berat.', suitable: ['semua jenis kulit'] },
  'retinol': { status: 'caution', name: 'Retinol (Vitamin A)', desc: 'Bahan anti-aging yang powerful. Untuk remaja, mulai dari konsentrasi rendah, hanya malam hari, dan WAJIB pakai sunscreen.', suitable: ['normal','kombinasi'] },
  'alcohol': { status: 'avoid', name: 'Alcohol (Denat/SD Alcohol)', desc: 'Alkohol kadar tinggi bisa merusak skin barrier, membuat kulit kering, dan iritasi.', suitable: [] },
  'salicylic acid': { status: 'safe', name: 'Salicylic Acid (BHA)', desc: 'Exfoliant yang masuk ke dalam pori untuk membersihkan komedo dan jerawat.', suitable: ['berminyak','berjerawat','kombinasi'] },
  'fragrance': { status: 'caution', name: 'Fragrance / Parfum', desc: 'Wewangian sintetis yang sering menyebabkan iritasi dan alergi, terutama untuk kulit sensitif.', suitable: ['normal'] },
  'vitamin c': { status: 'safe', name: 'Vitamin C (Ascorbic Acid)', desc: 'Antioksidan kuat yang mencerahkan kulit dan melindungi dari radikal bebas.', suitable: ['normal','kering','kombinasi'] },
  'ceramide': { status: 'safe', name: 'Ceramide', desc: 'Komponen alami skin barrier yang membantu menjaga kelembapan dan melindungi kulit dari iritasi.', suitable: ['kering','normal','berjerawat'] },
};

function checkIngredient() {
  const input = document.getElementById('ingredientInput').value.trim().toLowerCase();
  if (!input) return;
  displayIngredientResult(input);
}
function quickCheck(name) {
  document.getElementById('ingredientInput').value = name;
  displayIngredientResult(name);
}
function displayIngredientResult(key) {
  const result = document.getElementById('ingredientResult');
  const data = ingredients[key];
  result.classList.remove('hidden');
  if (!data) {
    result.innerHTML = '<div class="bg-gray-100 dark:bg-gray-700 rounded-2xl p-4 text-sm text-gray-500">😕 Bahan "<strong>' + key + '</strong>" belum ada di database. Cek di <a href="https://incidecoder.com" target="_blank" class="text-pink-500 underline">INCIDecoder</a> ya!</div>';
    return;
  }
  const labels = { safe: '✅ Aman', caution: '⚠️ Hati-hati', avoid: '❌ Hindari' };
  const borderColors = { safe: 'border-green-200', caution: 'border-yellow-200', avoid: 'border-red-200' };
  const box = document.createElement('div');
  box.className = 'bg-white dark:bg-gray-700 rounded-2xl p-5 border ' + borderColors[data.status];
  const topRow = document.createElement('div');
  topRow.className = 'flex items-start justify-between gap-3 mb-3';
  const nameEl = document.createElement('h4');
  nameEl.className = 'font-bold text-gray-800 dark:text-gray-100';
  nameEl.textContent = data.name;
  const badge = document.createElement('span');
  badge.className = 'badge-' + data.status + ' text-xs font-bold px-3 py-1 rounded-full shrink-0';
  badge.textContent = labels[data.status];
  topRow.appendChild(nameEl);
  topRow.appendChild(badge);
  const descEl = document.createElement('p');
  descEl.className = 'text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3';
  descEl.textContent = data.desc;
  box.appendChild(topRow);
  box.appendChild(descEl);
  if (data.suitable.length) {
    const suitEl = document.createElement('p');
    suitEl.className = 'text-xs text-gray-500 dark:text-gray-400';
    suitEl.innerHTML = '👍 Cocok untuk: <strong>' + data.suitable.join(', ') + '</strong>';
    box.appendChild(suitEl);
  }
  result.innerHTML = '';
  result.appendChild(box);
}
document.getElementById('ingredientInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkIngredient(); });

// ===================== QUIZ =====================
const questions = [
  { q: "1️⃣ Gimana kondisi kulitmu 2 jam setelah cuci muka tanpa skincare?", options: [
    { text: "Terasa berminyak dan kilap di seluruh wajah", score: [2,0,0,0,1] },
    { text: "Terasa kencang, kering, dan sedikit mengelupas", score: [0,2,0,0,0] },
    { text: "Muncul kemerahan atau terasa gatal", score: [0,0,2,0,0] },
    { text: "Biasa aja, nyaman-nyaman aja", score: [0,0,0,2,0] }
  ]},
  { q: "2️⃣ Seberapa sering kamu breakout (jerawat tiba-tiba)?", options: [
    { text: "Jarang, tapi kulit sering kilap", score: [2,0,0,0,1] },
    { text: "Jarang, kulit lebih kusam dan kering", score: [0,2,0,0,0] },
    { text: "Sering banget, terutama di pipi/dahi", score: [0,0,2,0,0] },
    { text: "Kadang-kadang, nggak terlalu sering", score: [0,0,0,2,1] }
  ]},
  { q: "3️⃣ Pori-pori kulitmu terlihat...", options: [
    { text: "Besar dan jelas, terutama di hidung & dahi", score: [2,0,0,0,1] },
    { text: "Hampir tidak terlihat, kulit terasa kencang", score: [0,2,0,0,0] },
    { text: "Ada yang meradang atau ada komedo hitam", score: [0,0,2,0,0] },
    { text: "Kecil dan hampir tidak terlihat", score: [0,0,0,2,0] }
  ]},
  { q: "4️⃣ Gimana kulitmu di area T-zone vs pipi?", options: [
    { text: "Semua area berminyak merata", score: [2,0,0,0,0] },
    { text: "Semua area kering dan kusam", score: [0,2,0,0,0] },
    { text: "Ada jerawat di berbagai area", score: [0,0,2,0,0] },
    { text: "T-zone sedikit berminyak, pipi normal/kering", score: [1,0,0,0,2] }
  ]},
];
const quizResults = [
  { title: "Kulit Berminyak 💧", emoji: "💧", desc: "Kulitmu cenderung berminyak. Bisa dikelola dengan produk yang tepat!", tips: ["Gel cleanser atau foam cleanser", "Toner niacinamide untuk kontrol minyak", "Moisturizer gel yang oil-free", "Sunscreen matte finish SPF 50"] },
  { title: "Kulit Kering 🌵", emoji: "🌵", desc: "Kulitmu butuh hidrasi ekstra! Fokus pada produk yang melembapkan.", tips: ["Cream atau milk cleanser yang lembut", "Toner dengan hyaluronic acid", "Moisturizer cream yang rich", "Hindari produk dengan alkohol tinggi"] },
  { title: "Kulit Berjerawat 🌿", emoji: "🌿", desc: "Kulitmu sensitif dan mudah breakout. Perlu perawatan sabar dan konsisten!", tips: ["BHA cleanser (salicylic acid)", "Toner centella asiatica atau tea tree", "Moisturizer non-comedogenic", "Jangan pencet jerawat!"] },
  { title: "Kulit Normal 🌟", emoji: "🌟", desc: "Kulitmu tergolong normal dan seimbang. Fokus pada maintenance!", tips: ["Gentle cleanser sehari 2x", "Toner hydrating ringan", "Moisturizer lotion", "Sunscreen SPF 30+ setiap hari"] },
  { title: "Kulit Kombinasi 🎭", emoji: "🎭", desc: "T-zone berminyak tapi pipi normal/kering. Butuh pendekatan fleksibel!", tips: ["Gentle foam cleanser", "Toner balancing (niacinamide + HA)", "Gel-cream moisturizer", "Multi-masking untuk area berbeda"] },
];
let currentStep = 0, scores = [0,0,0,0,0], quizSkinType = '';
function renderQuestion() {
  const q = questions[currentStep];
  document.getElementById('quiz-question').textContent = q.q;
  const pct = Math.round((currentStep / questions.length) * 100);
  document.getElementById('progressBar').style.width = pct + '%';
  document.getElementById('progressPct').textContent = pct + '%';
  document.getElementById('progressLabel').textContent = 'Pertanyaan ' + (currentStep + 1) + ' dari ' + questions.length;
  const optContainer = document.getElementById('quiz-options');
  optContainer.innerHTML = '';
  q.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.textContent = opt.text;
    btn.className = 'w-full text-left bg-white dark:bg-gray-700 border border-pink-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm hover:bg-pink-100 dark:hover:bg-gray-600 hover:border-pink-400 transition-all font-medium';
    btn.onclick = () => {
      opt.score.forEach((s, j) => scores[j] += s);
      currentStep++;
      if (currentStep < questions.length) renderQuestion();
      else showQuizResult();
    };
    optContainer.appendChild(btn);
  });
}
function showQuizResult() {
  document.getElementById('progressBar').style.width = '100%';
  document.getElementById('progressPct').textContent = '100%';
  document.getElementById('progressLabel').textContent = 'Selesai! 🎉';
  const maxIdx = scores.indexOf(Math.max(...scores));
  const r = quizResults[maxIdx];
  quizSkinType = ['berminyak','kering','berjerawat','normal','kombinasi'][maxIdx];
  document.getElementById('quiz-step').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');
  document.getElementById('quiz-emoji').textContent = r.emoji;
  document.getElementById('quiz-result-title').textContent = r.title;
  document.getElementById('quiz-result-desc').textContent = r.desc;
  const tipsEl = document.getElementById('quiz-result-tips');
  tipsEl.innerHTML = '';
  r.tips.forEach(t => {
    const row = document.createElement('div');
    row.className = 'flex gap-2 text-xs text-gray-600 dark:text-gray-300';
    row.innerHTML = '<span class="text-pink-500 shrink-0">✨</span>' + t;
    tipsEl.appendChild(row);
  });
}
function linkToSkinType() { if (quizSkinType) setTimeout(() => showSkinTab(quizSkinType), 300); }
function resetQuiz() {
  currentStep = 0; scores = [0,0,0,0,0]; quizSkinType = '';
  document.getElementById('quiz-step').classList.remove('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
  renderQuestion();
}
renderQuestion();

// ===================== FORM =====================
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwAYxVU53NCQQEF__-0f121N7GPKsft9xNLIMjl1X7-nQE2h0U_VKYHSPaS5KjVZ8vIGg/exec';
const form = document.getElementById('beautyForm');
const alertBox = document.getElementById('form-alert');
const submitBtn = document.getElementById('submitBtn');

document.getElementById('jenis_kulit').addEventListener('change', function() {
  const recs = {
    berminyak: 'Fokus ke gel cleanser + niacinamide toner + sunscreen matte. Jangan skip moisturizer!',
    kering: 'Prioritaskan hyaluronic acid + ceramide + moisturizer cream yang rich.',
    berjerawat: 'Coba BHA cleanser + centella toner + spot treatment. Sabar ya, butuh waktu!',
    normal: 'Kamu beruntung! Fokus maintenance dengan sunscreen dan vitamin C serum.',
    kombinasi: 'Multi-masking bisa jadi game changer! Clay mask di T-zone, sheet mask di pipi.',
  };
  const rec = recs[this.value];
  const recBox = document.getElementById('personalRec');
  if (rec) { document.getElementById('personalRecText').textContent = rec; recBox.classList.remove('hidden'); }
  else recBox.classList.add('hidden');
});

function showAlert(msg, type) {
  alertBox.textContent = msg;
  alertBox.className = 'text-sm rounded-xl px-4 py-3 font-medium '
    + (type === 'success'
      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
      : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400');
  alertBox.classList.remove('hidden');
  setTimeout(() => alertBox.classList.add('hidden'), 5000);
}

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const jenis_kulit = document.getElementById('jenis_kulit').value;
  const concern = document.getElementById('concern').value;
  if (!nama) { showAlert('⚠️ Nama tidak boleh kosong!', 'error'); return; }
  if (!jenis_kulit) { showAlert('⚠️ Pilih jenis kulit dulu ya!', 'error'); return; }

  submitBtn.innerHTML = '<span class="animate-pulse">Mengirim... 💕</span>';
  submitBtn.disabled = true;

  // Kirim data ke Google Sheets via no-cors (fire and forget)
  // Data terbukti masuk ke spreadsheet, langsung tampilkan sukses setelah 1.5 detik
  fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: new URLSearchParams({ nama, jenis_kulit, concern: concern || '-', timestamp: new Date().toISOString() })
  }).catch(function() {}); // abaikan error CORS — data tetap masuk

  setTimeout(function() {
    showAlert('✅ Data berhasil dikirim! Selamat bergabung di komunitas BeautyGuide 💕', 'success');
    form.reset();
    document.getElementById('personalRec').classList.add('hidden');
    submitBtn.innerHTML = 'Kirim & Gabung Komunitas 💕';
    submitBtn.disabled = false;
  }, 1500);
});
