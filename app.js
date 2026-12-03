// ==================== ฐานข้อมูลคำถาม 15 ข้อหลัก ====================
const baseQuestions = [
  { cat: "อินเดีย", topic: "🇮🇳 การเผยแพร่วัฒนธรรมอินเดีย", question: "วัฒนธรรมอินเดีย (พราหมณ์-ฮินดู และพุทธ) เริ่มเข้ามาในคาบสมุทรมลายูในยุคใดและผ่านบุคคลกลุ่มใด?", options: ["คริสต์ศตวรรษที่ 1-5 ผ่านพ่อค้าและพราหมณ์ชาวอินเดีย", "คริสต์ศตวรรษที่ 13-14 ผ่านนักรบมองโกล", "คริสต์ศตวรรษที่ 16 ผ่านนักเดินเรือชาวยุโรป", "คริสต์ศตวรรษที่ 19 ผ่านแรงงานเหมืองแร่"], answer: 0, hint: "อยู่ในช่วง พ.ศ. 543-1043 ผ่านการเดินเรือค้าขาย", explanation: "วัฒนธรรมอินเดียเข้ามาในยุคแรกเริ่มช่วงคริสต์ศตวรรษที่ 1-5 ผ่านพ่อค้าและพราหมณ์ชาวอินเดียที่เดินทางมาค้าขาย" },
  { cat: "อินเดีย", topic: "🇮🇳 การเผยแพร่วัฒนธรรมอินเดีย", question: "ข้อใดคืออิทธิพลของอินเดียด้าน 'ระบบการปกครองและพิธีกรรมในราชสำนัก' ของมาเลเซีย?", options: ["แนวคิดเทวราชา (Divine Kingship) การใช้คำนำหน้า 'Raja' และพิธีบรมราชาภิเษก", "การปกครองระบอบสาธารณรัฐและระบบกฎหมายคอมมอนลอว์", "การจัดตั้งสภาขุนนางแบบตะวันตกและการเลือกตั้งผู้ว่าการรัฐ", "ระบบกงสีและการปกครองโดยสุลต่านแบบอาหรับ"], answer: 0, hint: "เกี่ยวข้องกับกษัตริย์และคำว่า Raja", explanation: "อินเดียส่งอิทธิพลด้านแนวคิดเทวราชา การใช้คำนำหน้า 'Raja' รวมถึงพิธีบรมราชาภิเษก (Coronation) การใช้น้ำมนต์และเครื่องประกอบพิธี" },
  { cat: "อินเดีย", topic: "🇮🇳 การเผยแพร่วัฒนธรรมอินเดีย", question: "คำยืมภาษาบาลี-สันสกฤตในภาษามลายูข้อใดมีความหมายตรงกับภาษาไทยว่า 'เวลา' และ 'พิธี'?", options: ["Waktu และ Upacara", "Raja และ Duta", "Negeri และ Raja", "Duta และ Waktu"], answer: 0, hint: "คำขึ้นต้นด้วย W และ U", explanation: "ภาษามลายูรับคำยืมจากบาลี-สันสกฤตจำนวนมาก เช่น Raja (ราชา), Duta (ทูต), Waktu (เวลา), Negeri (เมือง), และ Upacara (พิธี)" },
  { cat: "อินเดีย", topic: "🇮🇳 การเผยแพร่วัฒนธรรมอินเดีย", question: "โบราณสถานแห่งใดในรัฐเกดะห์ (Kedah) ที่สะท้อนถึงอิทธิพลสถาปัตยกรรมแบบฮินดูและพุทธสถานโบราณของอินเดีย?", options: ["โบราณสถานในหุบเขาบูจัง (Bujang Valley Archaeological Site)", "ป้อมปราการอา ฟาโมซา (A Famosa)", "อาคารสตัดธิวส์ (The Stadthuys)", "มัสยิดจาเม็ก (Masjid Jamek)"], answer: 0, hint: "ชื่อหุบเขาในรัฐเกดะห์ (Bujang...)", explanation: "โบราณสถานในหุบเขาบูจัง (Bujang Valley) รัฐเกดะห์ เป็นหลักฐานสำคัญของสถาปัตยกรรมแบบฮินดูและพุทธสถานในมาเลเซีย" },
  { cat: "อาหรับ", topic: "🕌 การเผยแพร่วัฒนธรรมอาหรับ", question: "ศาสนาอิสลามและวัฒนธรรมอาหรับเข้ามาเจริญรุ่งเรืองถึงขีดสุดในยุคใด และมีเมืองใดเป็นศูนย์กลาง?", options: ["ศตวรรษที่ 13-14 รุ่งเรืองถึงขีดสุดในยุคอาณาจักรสุลต่านแห่งมะละกา", "ศตวรรษที่ 1-5 รุ่งเรืองในยุคอาณาจักรลังกาสุกะ", "ศตวรรษที่ 19 รุ่งเรืองในยุครัฐมลายูภายใต้การปกครองของอังกฤษ", "ศตวรรษที่ 17 รุ่งเรืองในยุคอาณานิคมฮอลันดา"], answer: 0, hint: "เมืองท่าสำคัญในช่องแคบมะละกาช่วงศตวรรษที่ 13-14", explanation: "ศาสนาอิสลามเข้ามาในศตวรรษที่ 13-14 ผ่านการค้าของชาวอาหรับและอินเดียมุสลิม และเจริญรุ่งเรืองถึงขีดสุดในยุคอาณาจักรสุลต่านแห่งมะละกา" },
  { cat: "อาหรับ", topic: "🕌 การเผยแพร่วัฒนธรรมอาหรับ", question: "ข้อใดคืออิทธิพลของวัฒนธรรมอาหรับและศาสนาอิสลามที่มีต่อ 'ชุดประจำชาติ' และ 'อาหาร' ของมาเลเซีย?", options: ["ชุด 'บาจู มลายู' (Baju Melayu) และหลักการอาหารฮาลาล เช่น นาซิ เลอมัก และสะเต๊ะ", "ชุด 'เคบาย่า' (Kebaya) และอาหารประเภทติ่มซำ", "ชุดสูทสากลและวัฒนธรรมการดื่มชายามบ่าย", "ชุดผ้าไหมไทยและการรับประทานข้าวเหนียวมะม่วง"], answer: 0, hint: "ชุดประจำชาติชื่อ Baju Melayu", explanation: "วัฒนธรรมอาหรับ-อิสลามส่งอิทธิพลให้เกิดชุดประจำชาติ 'บาจู มลายู' (Baju Melayu) รวมถึงวัฒนธรรมอาหารฮาลาล เช่น นาซิ เลอมัก และสะเต๊ะ" },
  { cat: "อาหรับ", topic: "🕌 การเผยแพร่วัฒนธรรมอาหรับ", question: "สถาปัตยกรรมสำคัญในกรุงกัวลาลัมเปอร์ที่ได้รับอิทธิพลจากศิลปะอิสลาม-อาหรับตามอินโฟกราฟิกคือสถานที่ใด?", options: ["มัสยิดจาเม็ก (Masjid Jamek)", "โบสถ์ไครสต์ มะละกา (Christ Church)", "วัดพุทธศิลปะไทยในรัฐกลันตัน", "ตึกแถวสไตล์ชิโน-โปรตุกีส"], answer: 0, hint: "มัสยิดเก่าแก่ใจกลางกัวลาลัมเปอร์", explanation: "มัสยิดจาเม็ก (Masjid Jamek) เป็นตัวอย่างสำคัญของสถาปัตยกรรมมัสยิดในมาเลเซียที่ได้รับอิทธิพลทางศาสนาและศิลปะจากอาหรับ" },
  { cat: "จีน", topic: "🏮 วัฒนธรรมจีนในคาบสมุทรมลายู", question: "ชาวจีนเข้ามาในคาบสมุทรมลายูใน 2 ช่วงสำคัญตามอินโฟกราฟิกคือช่วงใดบ้าง?", options: ["ศตวรรษที่ 15 (เจริญสัมพันธไมตรีและการค้ายุคมะละกา) และศตวรรษที่ 19-20 (แรงงานเหมืองแร่ดีบุกและเกษตรกรรม)", "ศตวรรษที่ 1-5 (เผยแพร่ศาสนา) และศตวรรษที่ 16 (ยึดครองเมืองท่า)", "ศตวรรษที่ 10 (สร้างอาณาจักรศรีวิชัย) และศตวรรษที่ 18 (ปฏิวัติอุตสาหกรรม)", "ศตวรรษที่ 12 (สร้างนครวัด) และศตวรรษที่ 21 (ยุคดิจิทัล)"], answer: 0, hint: "ยุคแรกคือยุคมะละกา ยุคสองคือยุคเหมืองดีบุก", explanation: "ชาวจีนเข้ามาครั้งแรกในศตวรรษที่ 15 เพื่อเจริญสัมพันธไมตรีและการค้าในยุคมะละกา และหลั่งไหลเข้ามาจำนวนมากในศตวรรษที่ 19-20 เพื่อเป็นแรงงานเหมืองแร่ดีบุก" },
  { cat: "จีน", topic: "🏮 วัฒนธรรมจีนในคาบสมุทรมลายู", question: "กลุ่มวัฒนธรรมเฉพาะตัวที่เกิดจากการผสมผสานระหว่างชาวจีนและชาวมลายูในคาบสมุทรมลายูเรียกว่าอะไร?", options: ["บาบ๋า-ย่าหยา (Baba-Nyonya) หรือ เปอรานากัน (Peranakan)", "ชาวคริสตัง (Kristang)", "ชาวสยาม (Malaysian Siamese)", "ชาวมามัก (Mamak)"], answer: 0, hint: "ขึ้นต้นด้วยคำว่า บาบ๋า...", explanation: "กลุ่มวัฒนธรรมเฉพาะตัวที่ผสมผสานจีนและมลายูคือ 'บาบ๋า-ย่าหยา' (Baba-Nyonya) หรือ 'เปอรานากัน' (Peranakan)" },
  { cat: "จีน", topic: "🏮 วัฒนธรรมจีนในคาบสมุทรมลายู", question: "เครื่องแต่งกายสตรีที่เป็นเอกลักษณ์ของวัฒนธรรมจีน-มลายู (เปอรานากัน) ตามอินโฟกราฟิกคือชุดใด?", options: ["ชุดเคบาย่า (Kebaya) และชุดบาจูปันจัง (Baju Panjang)", "ชุดบาจู มลายู (Baju Melayu)", "ชุดส่าหรี (Saree)", "ชุดกี่เพ้า (Qipao)"], answer: 0, hint: "เสื้อลูกไม้เข้ารูปคู่กับผ้าถุงปาเต๊ะ", explanation: "อิทธิพลด้านเครื่องแต่งกาย (Attire) ของวัฒนธรรมจีน-มลายู คือ ชุดเคบาย่า และชุดบาจูปันจัง" },
  { cat: "ยุโรป", topic: "⛵ มรดกโปรตุเกส ฮอลันดา และอังกฤษ", question: "ชาติตะวันตกชาติใดเข้ายึดครองมะละกาเป็นชาติแรกในปี ค.ศ. 1511 และทำให้เกิดลูกครึ่งชาว 'คริสตัง'?", options: ["โปรตุเกส (เกิดภาษา 'ปาเปียคริสตัง' และเผยแพร่ศาสนาคริสต์นิกายโรมันคาทอลิก)", "ฮอลันดา (สร้างโบสถ์ไครสต์ ตึกแดง)", "อังกฤษ (วางรากฐานระบบกฎหมายคอมมอนลอว์)", "สเปน (เผยแพร่ภาษาสเปนและระบำฟลามิงโก)"], answer: 0, hint: "ชาติเดียวกับที่สร้างป้อม A Famosa", explanation: "โปรตุเกสยึดครองมะละกาในปี ค.ศ. 1511 เกิดเป็นมรดกชาวคริสตัง (ลูกครึ่งโปรตุเกส-มลายู) ที่พูดภาษาปาเปียคริสตัง" },
  { cat: "ยุโรป", topic: "⛵ มรดกโปรตุเกส ฮอลันดา และอังกฤษ", question: "โบสถ์ไครสต์ มะละกา (ตึกแดง) ซึ่งอดีตเคยเป็นโบสถ์นิกายดัตช์ปฏิรูป เป็นมรดกทางสถาปัตยกรรมของชาติใด?", options: ["ฮอลันดา (ดัตช์) ซึ่งเข้ามาปกครองต่อในปี ค.ศ. 1641", "โปรตุเกส ซึ่งเข้ามาปกครองในปี ค.ศ. 1511", "อังกฤษ ซึ่งเข้ามาปกครองในปี ค.ศ. 1824", "อาหรับ ซึ่งเข้ามาค้าขายในศตวรรษที่ 13"], answer: 0, hint: "เข้ามาปกครองมะละกาต่อจากโปรตุเกสในปี ค.ศ. 1641", explanation: "ฮอลันดา (ดัตช์) เข้ามาปกครองมะละกาต่อจากโปรตุเกสในปี ค.ศ. 1641 และสร้าง 'โบสถ์ไครสต์ มะละกา (ตึกแดง)' ไว้" },
  { cat: "ยุโรป", topic: "⛵ มรดกโปรตุเกส ฮอลันดา และอังกฤษ", question: "ข้อใดคือมรดกทางวัฒนธรรมและโครงสร้างพื้นฐานที่ 'อังกฤษ' (ค.ศ. 1824) ทิ้งไว้ให้แก่มาเลเซีย?", options: ["ภาษาอังกฤษ ระบบกฎหมายคอมมอนลอว์ โรงเรียนสมัยใหม่ และกีฬาฟุตบอล-คริกเก็ต", "ภาษาปาเปียคริสตัง และศาสนาคริสต์นิกายโรมันคาทอลิก", "แนวคิดเทวราชา และคำยืมภาษาสันสกฤต", "การแสดงมะโย่ง และหนังตะลุง"], answer: 0, hint: "ระบบกฎหมายคอมมอนลอว์และกีฬาคริกเก็ต", explanation: "อังกฤษ (ค.ศ. 1824) วางรากฐานภาษาอังกฤษ ระบบกฎหมายคอมมอนลอว์ โรงเรียนสมัยใหม่ รวมถึงกีฬาฟุตบอลและคริกเก็ต" },
  { cat: "ไทย", topic: "🇹🇭 มรดกทางวัฒนธรรมของไทยในมาเลเซีย", question: "มรดกทางวัฒนธรรมของไทยในมาเลเซียปรากฏอย่างเด่นชัดในรัฐทางตอนเหนือรัฐใดบ้าง?", options: ["กลันตัน ตรังกานู เกดะห์ และปะลิส", "ยะโฮร์ มะละกา และเนกรีเซมบิลัน", "ซาบาห์ และซาราวัก", "สลังงอร์ และปาหัง"], answer: 0, hint: "4 รัฐที่ติดกับชายแดนภาคใต้ของไทย", explanation: "วัฒนธรรมไทยเข้ามาผ่านการติดต่อค้าขายและความสัมพันธ์ทางประวัติศาสตร์ โดยเฉพาะในรัฐทางตอนเหนือ ได้แก่ กลันตัน ตรังกานู เกดะห์ และปะลิส" },
  { cat: "ไทย", topic: "🇹🇭 มรดกทางวัฒนธรรมของไทยในมาเลเซีย", question: "ศิลปะการแสดงพื้นเมืองในรัฐกลันตันของมาเลเซียที่มีความคล้ายคลึงกับศิลปะทางภาคใต้ของไทยคือการแสดงใด?", options: ["มะโย่ง (Mak Yong) และ หนังตะลุง (Wayang Kulit)", "ระบำบราโย (Branyo)", "การเชิดสิงโต", "ระบำหน้าท้องอาหรับ"], answer: 0, hint: "ขึ้นต้นด้วย มะโย่ง และ หนัง...", explanation: "รัฐกลันตันมีศิลปะการแสดง 'มะโย่ง' (Mak Yong) และ 'หนังตะลุง' (Wayang Kulit) ที่มีความคล้ายคลึงกับศิลปะทางใต้ของไทย" }
];

// ==================== ตัวแปรสถานะเกม ====================
let allQuestions = [...baseQuestions, ...JSON.parse(localStorage.getItem("malaysia_custom_q") || "[]")];
let currentQuestions = [], currentIndex = 0, score = 0, playerName = "", selectedAvatar = "🐯";
let gameMode = "standard", timerInterval = null, timeVal = 0, isFrozen = false;
let hearts = 3, combo = 0, isBetActive = false, pvpScores = [0, 0], wrongAnswers = [], catStats = {};
let soundEnabled = true, tabSwitches = 0;

// ==================== การจัดการธีม (4 สไตล์) & ขนาดตัวอักษร ====================
const themes = [
  { id: "default", name: "มาเลเซียคลาสสิก", class: "" },
  { id: "dark", name: "โหมดมืดถนอมสายตา", class: "theme-dark" },
  { id: "emerald", name: "มรกตอิสลาม", class: "theme-emerald" },
  { id: "peranakan", name: "เปอรานากัน", class: "theme-peranakan" }
];

function applyTheme(themeId) {
  document.body.classList.remove("theme-dark", "theme-emerald", "theme-peranakan");
  const found = themes.find(t => t.id === themeId) || themes[0];
  if (found.class) document.body.classList.add(found.class);
  document.getElementById("theme-selector").value = found.id;
  document.getElementById("theme-indicator").textContent = `ธีม: ${found.name} | แพลตฟอร์มเรียนรู้พหุวัฒนธรรม`;
  localStorage.setItem("malaysia_quiz_theme_v2", found.id);
}

function cycleTheme() {
  const current = localStorage.getItem("malaysia_quiz_theme_v2") || "default";
  const nextIdx = (themes.findIndex(t => t.id === current) + 1) % themes.length;
  applyTheme(themes[nextIdx].id);
}

const fontSizes = ["font-sm", "font-md", "font-lg"];
let currentFontIdx = parseInt(localStorage.getItem("malaysia_font_idx") || "1");
function applyFontSize() {
  document.documentElement.classList.remove(...fontSizes);
  document.documentElement.classList.add(fontSizes[currentFontIdx]);
  localStorage.setItem("malaysia_font_idx", currentFontIdx);
}
function changeFontSize(delta) {
  currentFontIdx = Math.max(0, Math.min(fontSizes.length - 1, currentFontIdx + delta));
  applyFontSize();
}

// โหลดค่าเริ่มต้นเมื่อเปิดหน้าเว็บ
applyTheme(localStorage.getItem("malaysia_quiz_theme_v2") || "default");
applyFontSize();
if (localStorage.getItem("malaysia_last_player")) {
  document.getElementById("player-name").value = localStorage.getItem("malaysia_last_player");
}

// ==================== ระบบตรวจสอบการกรอกชื่อ (Name Verification) ====================
function validatePlayerName() {
  const input = document.getElementById("player-name");
  const errMsg = document.getElementById("name-error-msg");
  const trimmed = input.value.trim();

  if (!trimmed) {
    input.classList.remove("input-error");
    void input.offsetWidth; // รีเซ็ตแอนิเมชันสั่น
    input.classList.add("input-error");
    errMsg.classList.remove("hidden");
    input.focus();
    sfxWrong();
    return false;
  }
  clearNameError();
  return trimmed;
}

function clearNameError() {
  document.getElementById("player-name").classList.remove("input-error");
  document.getElementById("name-error-msg").classList.add("hidden");
}

function clearPlayerName() {
  const input = document.getElementById("player-name");
  input.value = "";
  clearNameError();
  input.focus();
}

// ==================== ระบบเสียงสังเคราะห์ (Web Audio API) ====================
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, type, duration) {
  if (!soundEnabled) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type; osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + duration);
}
function sfxCorrect() { playTone(523.25, 'sine', 0.15); setTimeout(() => playTone(659.25, 'sine', 0.25), 100); }
function sfxWrong() { playTone(220, 'sawtooth', 0.25); }
function sfxWin() { [523, 659, 783, 1046].forEach((f, i) => setTimeout(() => playTone(f, 'triangle', 0.25), i * 120)); }

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById("sound-toggle").textContent = soundEnabled ? "🔊" : "🔇";
}

// ==================== คีย์ลัดแป้นพิมพ์ระหว่างเล่น (1-4 & Enter) ====================
document.addEventListener("keydown", (e) => {
  if (document.getElementById("quiz-screen").classList.contains("hidden")) return;
  if (["1", "2", "3", "4"].includes(e.key)) {
    const btns = document.querySelectorAll("#options-container .option-btn");
    const idx = parseInt(e.key) - 1;
    if (btns[idx] && !btns[idx].disabled) btns[idx].click();
  } else if (e.key === "Enter" || e.key === " ") {
    const nextBtn = document.getElementById("next-btn");
    if (!nextBtn.classList.contains("hidden")) {
      e.preventDefault();
      nextBtn.click();
    }
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && !document.getElementById("quiz-screen").classList.contains("hidden")) {
    tabSwitches++;
  }
});

// ==================== XP, เลเวล, อวตาร และลิงก์ท้าดวล ====================
function updateXPDisplay() {
  const xp = parseInt(localStorage.getItem("malaysia_user_xp") || "0");
  const lv = Math.floor(xp / 100) + 1;
  const titles = ["ผู้เริ่มต้น", "นักสำรวจ", "ผู้รอบรู้", "นักประวัติศาสตร์", "ศาสตราจารย์พหุวัฒนธรรม"];
  const title = titles[Math.min(lv - 1, titles.length - 1)];
  document.getElementById("user-xp").textContent = xp;
  document.getElementById("user-level-title").textContent = `Lv.${lv} ${title}`;
}
updateXPDisplay();

function selectAvatar(el, emoji) {
  document.querySelectorAll(".avatar-opt").forEach(e => e.classList.remove("selected"));
  el.classList.add("selected");
  selectedAvatar = emoji;
}

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.has("challenger")) {
  const banner = document.getElementById("challenge-banner");
  banner.textContent = `⚔️ คำท้าดวลจาก "${urlParams.get("challenger")}" ทำไว้ ${urlParams.get("cscore")} คะแนน! คุณจะทำลายสถิติได้หรือไม่?`;
  banner.classList.remove("hidden");
}

// ==================== ระบบสลับแท็บ ====================
function switchTab(tabName) {
  document.querySelectorAll(".nav-tab").forEach((t, i) => {
    t.classList.toggle("active", ['play', 'study', 'board', 'tools'][i] === tabName);
  });
  ['play', 'study', 'board', 'tools'].forEach(id => {
    document.getElementById(`tab-${id}`).classList.toggle("hidden", id !== tabName);
  });
  if (tabName === 'board') renderBoardAndAchievements();
  if (tabName === 'tools') {
    document.getElementById("qr-img").src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(window.location.href.split('?')[0])}`;
  }
}

function toggleCategorySelect() {
  const mode = document.getElementById("game-mode").value;
  document.getElementById("category-box").classList.toggle("hidden", mode !== "category");
  document.getElementById("count-box").classList.toggle("hidden", mode === "category" || mode === "survival");
}

// ==================== เริ่มเกม & ระบบควบคุมการเล่น ====================
function startQuiz() {
  const validName = validatePlayerName();
  if (!validName) return; // หยุดทันทีหากไม่ได้กรอกชื่อ

  playerName = validName;
  localStorage.setItem("malaysia_last_player", playerName);
  gameMode = document.getElementById("game-mode").value;
  
  let pool = [...allQuestions];
  if (gameMode === "category") {
    const cat = document.getElementById("category-select").value;
    pool = pool.filter(q => q.cat === cat);
  } else {
    const count = gameMode === "survival" ? pool.length : parseInt(document.getElementById("question-count").value);
    pool = pool.sort(() => 0.5 - Math.random()).slice(0, count);
  }

  currentQuestions = pool;
  currentIndex = 0; score = 0; hearts = 3; combo = 0; pvpScores = [0, 0];
  wrongAnswers = []; catStats = {}; tabSwitches = 0;

  ["ll-5050", "ll-freeze", "ll-hint"].forEach(id => document.getElementById(id).disabled = false);
  document.getElementById("hearts-display").classList.toggle("hidden", gameMode !== "survival");
  document.getElementById("pvp-turn-badge").classList.toggle("hidden", gameMode !== "pvp");

  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");

  if (gameMode !== "speed") {
    timeVal = 0;
    startGlobalTimer();
  }
  showQuestion();
}

function quitQuiz() {
  if (confirm("ต้องการออกจากแบบทดสอบกลางคันใช่หรือไม่? (คะแนนรอบนี้จะไม่ถูกบันทึก)")) {
    clearInterval(timerInterval);
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");
  }
}

function formatTime(sec) {
  return `${Math.floor(sec / 60).toString().padStart(2, '0')}:${(sec % 60).toString().padStart(2, '0')}`;
}

function startGlobalTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!isFrozen) {
      timeVal++;
      document.getElementById("timer-display").textContent = formatTime(timeVal);
    }
  }, 1000);
}

function startSpeedTimer() {
  clearInterval(timerInterval);
  timeVal = 15;
  document.getElementById("timer-display").textContent = `00:${timeVal}`;
  timerInterval = setInterval(() => {
    if (!isFrozen) {
      timeVal--;
      document.getElementById("timer-display").textContent = `00:${timeVal.toString().padStart(2, '0')}`;
      if (timeVal <= 0) {
        clearInterval(timerInterval);
        handleAnswer(null, { isCorrect: false, text: "หมดเวลา!" }, [], currentQuestions[currentIndex]);
      }
    }
  }, 1000);
}

function showQuestion() {
  isBetActive = false;
  document.getElementById("ll-bet").classList.remove("active-bet");
  document.getElementById("hint-box").classList.add("hidden");
  document.getElementById("explanation-box").classList.add("hidden");
  document.getElementById("next-btn").classList.add("hidden");

  const q = currentQuestions[currentIndex];
  q.isMystery = (currentIndex > 1 && Math.random() < 0.2);
  document.getElementById("mystery-badge").classList.toggle("hidden", !q.isMystery);

  document.getElementById("question-counter").textContent = `ข้อ ${currentIndex + 1}/${currentQuestions.length}`;
  document.getElementById("score-counter").textContent = `คะแนน: ${score}`;
  document.getElementById("hearts-display").textContent = "❤️".repeat(hearts);
  document.getElementById("progress-fill").style.width = `${(currentIndex / currentQuestions.length) * 100}%`;
  document.getElementById("topic-badge").textContent = q.topic;
  document.getElementById("question-text").textContent = q.question;

  if (gameMode === "pvp") {
    const turn = currentIndex % 2 === 0 ? "ผู้เล่น 1 (A)" : "ผู้เล่น 2 (B)";
    document.getElementById("pvp-turn-badge").textContent = `ตาของ: ${turn}`;
  }

  const optionsDiv = document.getElementById("options-container");
  optionsDiv.innerHTML = "";
  let mapped = q.options.map((opt, idx) => ({ text: opt, isCorrect: idx === q.answer })).sort(() => 0.5 - Math.random());

  mapped.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${i + 1}. ${opt.text}`;
    btn.dataset.rawText = opt.text;
    btn.onclick = () => handleAnswer(btn, opt, mapped, q);
    optionsDiv.appendChild(btn);
  });

  if (gameMode === "speed") startSpeedTimer();
}

// ==================== ตัวช่วย 50:50, หยุดเวลา, คำใบ้, เดิมพัน ====================
function use5050() {
  document.getElementById("ll-5050").disabled = true;
  const buttons = Array.from(document.querySelectorAll(".option-btn"));
  const q = currentQuestions[currentIndex];
  const correctText = q.options[q.answer];
  const wrongBtns = buttons.filter(b => b.dataset.rawText !== correctText).sort(() => 0.5 - Math.random()).slice(0, 2);
  wrongBtns.forEach(b => { b.disabled = true; b.style.opacity = "0.25"; });
}

function useFreeze() {
  document.getElementById("ll-freeze").disabled = true;
  isFrozen = true;
  document.getElementById("timer-display").style.color = "#0284c7";
  setTimeout(() => { isFrozen = false; document.getElementById("timer-display").style.color = ""; }, 10000);
}

function useHint() {
  document.getElementById("ll-hint").disabled = true;
  const hintBox = document.getElementById("hint-box");
  hintBox.innerHTML = `<strong>💡 คำใบ้:</strong> ${currentQuestions[currentIndex].hint || "วิเคราะห์จากช่วงเวลาและสถานที่ในโจทย์"}`;
  hintBox.classList.remove("hidden");
}

function toggleBet() {
  isBetActive = !isBetActive;
  document.getElementById("ll-bet").classList.toggle("active-bet", isBetActive);
}

function speakCurrentQuestion() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(currentQuestions[currentIndex].question);
    u.lang = 'th-TH';
    window.speechSynthesis.speak(u);
  }
}

// ==================== ตรวจคำตอบ ====================
function handleAnswer(selectedBtn, selectedOpt, mappedOptions, q) {
  if (gameMode === "speed") clearInterval(timerInterval);
  const buttons = document.querySelectorAll(".option-btn");
  let correctText = q.options[q.answer];
  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.rawText === correctText) btn.classList.add("correct");
  });

  if (!catStats[q.cat]) catStats[q.cat] = { correct: 0, total: 0 };
  catStats[q.cat].total++;

  let multiplier = (q.isMystery ? 3 : 1) * (isBetActive ? 2 : 1);

  if (selectedOpt.isCorrect) {
    sfxCorrect();
    combo++;
    catStats[q.cat].correct++;
    let gained = 1 * multiplier + (gameMode === "speed" ? Math.ceil(timeVal / 5) : 0);
    score += gained;
    if (gameMode === "pvp") pvpScores[currentIndex % 2] += gained;
  } else {
    sfxWrong();
    combo = 0;
    if (selectedBtn) selectedBtn.classList.add("wrong");
    if (isBetActive) score = Math.max(0, score - 1);
    if (gameMode === "survival") {
      hearts--;
      document.getElementById("hearts-display").textContent = "❤️".repeat(Math.max(0, hearts));
    }
    wrongAnswers.push({ question: q.question, chosen: selectedOpt.text, correct: correctText, explanation: q.explanation });
  }

  document.getElementById("score-counter").textContent = `คะแนน: ${score}`;
  const comboEl = document.getElementById("combo-badge");
  comboEl.textContent = `🔥 ${combo}x Combo`;
  comboEl.classList.toggle("hidden", combo < 2);

  const expBox = document.getElementById("explanation-box");
  expBox.innerHTML = `<strong>📖 เฉลย:</strong> ${q.explanation}`;
  expBox.classList.remove("hidden");

  const nextBtn = document.getElementById("next-btn");
  const isGameOver = (gameMode === "survival" && hearts <= 0) || (currentIndex + 1 >= currentQuestions.length);
  nextBtn.textContent = isGameOver ? "ดูผลคะแนน 🏆" : "ข้อถัดไป ➔";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  if ((gameMode === "survival" && hearts <= 0) || (currentIndex + 1 >= currentQuestions.length)) {
    showResult();
  } else {
    currentIndex++;
    showQuestion();
  }
}

// ==================== สรุปผล กราฟ เหรียญตรา & พลุ ====================
function showResult() {
  clearInterval(timerInterval);
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");

  const total = currentIndex + 1;
  const cheatTag = tabSwitches > 0 ? ` ⚠️ (สลับหน้าจอ ${tabSwitches} ครั้ง)` : "";
  document.getElementById("result-player").textContent = `${selectedAvatar} ${playerName}${cheatTag}`;
  document.getElementById("final-score").textContent = `${score}`;
  document.getElementById("final-stats").textContent = `ตอบถูก ${total - wrongAnswers.length}/${total} ข้อ | เวลา: ${gameMode === 'speed' ? 'Speed Mode' : formatTime(timeVal)}`;

  const pvpBox = document.getElementById("pvp-winner-box");
  if (gameMode === "pvp") {
    const winText = pvpScores[0] > pvpScores[1] ? "🏆 ผู้เล่น A ชนะ!" : pvpScores[1] > pvpScores[0] ? "🏆 ผู้เล่น B ชนะ!" : "🤝 เสมอกัน!";
    pvpBox.textContent = `${winText} (A ได้ ${pvpScores[0]} คะแนน vs B ได้ ${pvpScores[1]} คะแนน)`;
    pvpBox.classList.remove("hidden");
  } else {
    pvpBox.classList.add("hidden");
  }

  const bdDiv = document.getElementById("category-breakdown");
  bdDiv.innerHTML = "";
  Object.keys(catStats).forEach(cat => {
    const pct = Math.round((catStats[cat].correct / catStats[cat].total) * 100);
    bdDiv.innerHTML += `
      <div class="cat-bar-row">
        <div style="display:flex; justify-content:space-between;"><span>วัฒนธรรม${cat}</span><span>${catStats[cat].correct}/${catStats[cat].total} (${pct}%)</span></div>
        <div class="cat-bar-bg"><div class="cat-bar-fill" style="width:${pct}%"></div></div>
      </div>`;
  });

  const revBtn = document.getElementById("toggle-review-btn");
  const revList = document.getElementById("review-list");
  revList.innerHTML = "";
  if (wrongAnswers.length > 0) {
    revBtn.classList.remove("hidden");
    document.getElementById("wrong-count").textContent = wrongAnswers.length;
    wrongAnswers.forEach((w, i) => {
      revList.innerHTML += `<div style="background:var(--bg-option); padding:10px; border-left:4px solid #dc2626; margin-bottom:8px; border-radius:6px; font-size:0.88rem;">
        <strong>${i+1}. ${w.question}</strong><br><span style="color:#dc2626">❌ ตอบ: ${w.chosen}</span> | <span style="color:#16a34a">✅ เฉลย: ${w.correct}</span><br><small>${w.explanation}</small></div>`;
    });
  } else {
    revBtn.classList.add("hidden");
  }

  const earnedXP = score * 15;
  localStorage.setItem("malaysia_user_xp", parseInt(localStorage.getItem("malaysia_user_xp") || "0") + earnedXP);
  updateXPDisplay();

  const records = JSON.parse(localStorage.getItem("malaysia_quiz_leaderboard") || "[]");
  records.push({ name: `${selectedAvatar} ${playerName}`, score: score, total: total, time: gameMode === 'speed' ? 0 : timeVal, mode: gameMode });
  records.sort((a, b) => b.score - a.score || a.time - b.time);
  localStorage.setItem("malaysia_quiz_leaderboard", JSON.stringify(records.slice(0, 10)));

  checkAchievements(total - wrongAnswers.length, total);
  if ((total - wrongAnswers.length) / total >= 0.8) { sfxWin(); launchConfetti(); }
}

function checkAchievements(correctCount, total) {
  const unlocked = JSON.parse(localStorage.getItem("malaysia_achievements") || "[]");
  const unlock = (id) => { if (!unlocked.includes(id)) unlocked.push(id); };
  unlock("first_play");
  if (correctCount === total && total >= 5) unlock("perfect_score");
  if (gameMode !== "speed" && timeVal <= 35 && total >= 5) unlock("speed_demon");
  if (combo >= 5) unlock("combo_master");
  if (gameMode === "survival" && hearts === 3 && total >= 5) unlock("survivor");
  localStorage.setItem("malaysia_achievements", JSON.stringify(unlocked));
}

function renderBoardAndAchievements() {
  const allAch = [
    { id: "first_play", icon: "🎮", title: "ก้าวแรกสู่มลายู" },
    { id: "perfect_score", icon: "👑", title: "คะแนนเต็ม 100%" },
    { id: "speed_demon", icon: "⚡", title: "ความเร็วแสง (<35วิ)" },
    { id: "combo_master", icon: "🔥", title: "คอมโบ 5 ข้อรวด" },
    { id: "survivor", icon: "❤️", title: "ไร้รอยขีดข่วน" }
  ];
  const unlocked = JSON.parse(localStorage.getItem("malaysia_achievements") || "[]");
  document.getElementById("achievements-grid").innerHTML = allAch.map(a =>
    `<div class="ach-card ${unlocked.includes(a.id) ? 'unlocked' : ''}"><div style="font-size:1.5rem">${a.icon}</div><div>${a.title}</div></div>`
  ).join("");

  const records = JSON.parse(localStorage.getItem("malaysia_quiz_leaderboard") || "[]");
  const tbody = document.getElementById("leaderboard-body");
  tbody.innerHTML = records.length ? records.map((r, i) =>
    `<tr><td>${i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1}</td><td>${r.name}</td><td><strong>${r.score}</strong></td><td>${r.mode==='speed'?'Speed':formatTime(r.time)}</td><td>${r.mode}</td></tr>`
  ).join("") : `<tr><td colspan="5" style="text-align:center">ยังไม่มีสถิติ</td></tr>`;
}

function clearLeaderboard() {
  if (confirm("ล้างสถิติทั้งหมด?")) { localStorage.removeItem("malaysia_quiz_leaderboard"); renderBoardAndAchievements(); }
}

// ==================== แชร์ การ์ดภาพ และลิงก์ท้าดวล ====================
function copyResultText() {
  const txt = `🇲🇾 ผลทดสอบวัฒนธรรมต่างชาติในมาเลเซีย\n👤 ${selectedAvatar} ${playerName}\n🏆 คะแนนรวม: ${score} คะแนน\n⏱️ เวลา: ${formatTime(timeVal)}\n🔗 เล่นได้ที่: ${window.location.href.split('?')[0]}`;
  navigator.clipboard.writeText(txt).then(() => {
    document.getElementById("copy-result-btn").textContent = "✅ คัดลอกแล้ว!";
    setTimeout(() => document.getElementById("copy-result-btn").textContent = "📋 คัดลอกส่งครู", 2000);
  });
}

function copyChallengeLink() {
  const url = `${window.location.href.split('?')[0]}?challenger=${encodeURIComponent(playerName)}&cscore=${score}`;
  navigator.clipboard.writeText(url).then(() => alert("คัดลอกลิงก์ท้าดวลแล้ว! ส่งให้เพื่อนในแชทได้เลย"));
}

function downloadScoreCard() {
  const c = document.getElementById("score-canvas"), ctx = c.getContext("2d");
  ctx.fillStyle = "#0032a0"; ctx.fillRect(0, 0, 800, 450);
  ctx.strokeStyle = "#ffcc00"; ctx.lineWidth = 10; ctx.strokeRect(20, 20, 760, 410);
  ctx.fillStyle = "#ffcc00"; ctx.font = "bold 28px Prompt, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("เกียรติบัตรแบบทดสอบวัฒนธรรมต่างชาติในมาเลเซีย", 400, 85);
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 36px Prompt, sans-serif";
  ctx.fillText(`${selectedAvatar} ${playerName}`, 400, 175);
  ctx.fillStyle = "#93c5fd"; ctx.font = "bold 32px Prompt, sans-serif";
  ctx.fillText(`ทำได้ ${score} คะแนน | เวลา ${formatTime(timeVal)}`, 400, 260);
  ctx.fillStyle = "#cbd5e1"; ctx.font = "18px Prompt, sans-serif";
  ctx.fillText(`บันทึกผลเมื่อ ${new Date().toLocaleDateString('th-TH')}`, 400, 360);
  const a = document.createElement("a"); a.download = `ผลคะแนน_${playerName}.png`; a.href = c.toDataURL(); a.click();
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas"), ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const colors = ["#0032a0", "#ffcc00", "#cc0001", "#ffffff"];
  const pieces = Array.from({ length: 90 }, () => ({ x: Math.random() * canvas.width, y: Math.random() * -canvas.height, w: 10, h: 10, c: colors[Math.floor(Math.random() * 4)], s: Math.random() * 4 + 2 }));
  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.w, p.h); p.y += p.s; });
    if (++frames < 150) requestAnimationFrame(draw); else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

function resetQuiz() {
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("start-screen").classList.remove("hidden");
}

// ==================== แท็บ 2: คลังความรู้ & มินิเกม ====================
function showStudyTool(tool) {
  document.querySelectorAll(".study-panel").forEach(p => p.classList.add("hidden"));
  document.getElementById(`tool-${tool}`).classList.remove("hidden");
  if (tool === 'timeline') initTimeline();
  if (tool === 'matching') initMatchingGame();
}

const flashcards = [
  { q: "🇮🇳 วัฒนธรรมอินเดีย (ศตวรรษที่ 1-5)", a: "นำศาสนาพราหมณ์-ฮินดูและพุทธ แนวคิดเทวราชา (Raja) พิธีบรมราชาภิเษก คำยืมบาลี-สันสกฤต และโบราณสถานหุบเขาบูจังเข้ามา" },
  { q: "🕌 วัฒนธรรมอาหรับ (ศตวรรษที่ 13-14)", a: "เผยแพร่ศาสนาอิสลามจนรุ่งเรืองสูงสุดในยุคมะละกา เกิดอักษรยาวี ชุดบาจูมลายู อาหารฮาลาล และสถาปัตยกรรมมัสยิดจาเม็ก" },
  { q: "🏮 วัฒนธรรมจีน (ศตวรรษที่ 15 และ 19-20)", a: "เกิดกลุ่มลูกผสม 'บาบ๋า-ย่าหยา (เปอรานากัน)' อาหารญอนยา ชุดเคบาย่า เทศกาลตรุษจีน และแรงงานเหมืองดีบุก" },
  { q: "⛵ โปรตุเกส ฮอลันดา และอังกฤษ", a: "โปรตุเกส (1511) เกิดชาวคริสตัง | ฮอลันดา (1641) สร้างตึกแดง | อังกฤษ (1824) วางระบบกฎหมายคอมมอนลอว์และภาษาอังกฤษ" },
  { q: "🇹🇭 มรดกวัฒนธรรมไทยในมาเลเซีย", a: "ปรากฏในรัฐตอนเหนือ (กลันตัน ตรังกานู เกดะห์ ปะลิส) มีชุมชนชาวสยาม วัดพุทธ และการแสดงมะโย่ง-หนังตะลุง" }
];
let fcIndex = 0, fcFlipped = false;
function renderFlashcard() {
  document.getElementById("fc-side").textContent = fcFlipped ? "ด้านหลัง (สรุปเนื้อหา)" : `การ์ดที่ ${fcIndex+1}/${flashcards.length} (แตะเพื่อพลิก)`;
  document.getElementById("fc-content").textContent = fcFlipped ? flashcards[fcIndex].a : flashcards[fcIndex].q;
}
function flipFlashcard() { fcFlipped = !fcFlipped; renderFlashcard(); }
function nextFlashcard() { fcIndex = (fcIndex + 1) % flashcards.length; fcFlipped = false; renderFlashcard(); }
function prevFlashcard() { fcIndex = (fcIndex - 1 + flashcards.length) % flashcards.length; fcFlipped = false; renderFlashcard(); }
renderFlashcard();

const mapData = {
  kedah: "📍 รัฐเกดะห์: พบโบราณสถานใน 'หุบเขาบูจัง (Bujang Valley)' เป็นหลักฐานการเข้ามาของศาสนาพราหมณ์-ฮินดูและพุทธจากอินเดียตั้งแต่ศตวรรษที่ 1-5",
  kelantan: "📍 รัฐกลันตัน & ปะลิส: พื้นที่ชายแดนติดไทย มีชุมชนชาวสยาม วัดพุทธศิลปะไทย และการแสดงพื้นเมือง 'มะโย่ง' กับ 'หนังตะลุง'",
  penang: "📍 รัฐปีนัง: ศูนย์กลางสำคัญของวัฒนธรรมจีน-มลายู (เปอรานากัน / บาบ๋า-ย่าหยา) ตึกแถวชิโน-โปรตุกีส และอาหารญอนยา",
  malacca: "📍 รัฐมะละกา: เมืองท่าประวัติศาสตร์ รุ่งเรืองสูงสุดในยุคสุลต่าน (อาหรับ) และถูกปกครองโดยโปรตุเกส (ชาวคริสตัง) และดัตช์ (โบสถ์ตึกแดง)",
  kl: "📍 กรุงกัวลาลัมเปอร์: ผสมผสานมัสยิดจาเม็ก (ศิลปะอิสลาม-อาหรับ) กับอาคารสถาปัตยกรรมยุควิกตอเรียของอังกฤษ"
};
function selectMapPin(el, key) {
  document.querySelectorAll(".map-pin").forEach(p => p.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("map-info").textContent = mapData[key];
}
document.getElementById("map-info").textContent = mapData.kedah;

let timelineItems = [
  { order: 1, text: "🇮🇳 พ่อค้าและพราหมณ์อินเดียเข้ามา (ศตวรรษที่ 1-5)" },
  { order: 2, text: "🕌 พ่อค้าอาหรับเผยแพร่ศาสนาอิสลาม (ศตวรรษที่ 13-14)" },
  { order: 3, text: "⛵ โปรตุเกสเข้ายึดครองมะละกา (ค.ศ. 1511)" },
  { order: 4, text: "🇳🇱 ฮอลันดา (ดัตช์) เข้าปกครองมะละกา (ค.ศ. 1641)" },
  { order: 5, text: "🇬🇧 อังกฤษเข้าปกครองและวางระบบกฎหมาย (ค.ศ. 1824)" }
];
function initTimeline() { timelineItems.sort(() => 0.5 - Math.random()); renderTimeline(); }
function renderTimeline() {
  document.getElementById("timeline-list").innerHTML = timelineItems.map((item, idx) =>
    `<div class="timeline-item"><span>${item.text}</span><div>
      <button class="btn btn-secondary btn-sm" onclick="moveTimeline(${idx}, -1)">⬆️</button>
      <button class="btn btn-secondary btn-sm" onclick="moveTimeline(${idx}, 1)">⬇️</button>
    </div></div>`
  ).join("");
}
function moveTimeline(idx, dir) {
  if (idx + dir < 0 || idx + dir >= timelineItems.length) return;
  [timelineItems[idx], timelineItems[idx + dir]] = [timelineItems[idx + dir], timelineItems[idx]];
  renderTimeline();
}
function checkTimeline() {
  const isCorrect = timelineItems.every((item, idx) => item.order === idx + 1);
  const res = document.getElementById("timeline-result");
  res.textContent = isCorrect ? "🎉 ถูกต้องสมบูรณ์! คุณเรียงลำดับประวัติศาสตร์ได้แม่นยำมาก" : "❌ ยังไม่ถูกต้อง ลองสลับลำดับใหม่อีกครั้ง";
  res.style.color = isCorrect ? "#16a34a" : "#dc2626";
}

const matchPairs = [
  { term: "Raja / Upacara", nation: "🇮🇳 อินเดีย" },
  { term: "Baju Melayu / Halal", nation: "🕌 อาหรับ" },
  { term: "Baba-Nyonya / Kebaya", nation: "🏮 จีน" },
  { term: "Kristang / A Famosa", nation: "🇵🇹 โปรตุเกส" },
  { term: "Mak Yong / Wayang Kulit", nation: "🇹🇭 ไทย" }
];
let selLeft = null, selRight = null, matchedCount = 0;
function initMatchingGame() {
  selLeft = null; selRight = null; matchedCount = 0;
  document.getElementById("match-status").textContent = "";
  const lefts = [...matchPairs].sort(() => 0.5 - Math.random());
  const rights = [...matchPairs].sort(() => 0.5 - Math.random());
  document.getElementById("match-left").innerHTML = lefts.map(p => `<button class="match-btn" onclick="pickMatch('L', this, '${p.nation}')">${p.term}</button>`).join("");
  document.getElementById("match-right").innerHTML = rights.map(p => `<button class="match-btn" onclick="pickMatch('R', this, '${p.nation}')">${p.nation}</button>`).join("");
}
function pickMatch(side, btn, val) {
  if (side === 'L') { document.querySelectorAll("#match-left .match-btn").forEach(b => b.classList.remove("selected")); selLeft = { btn, val }; }
  else { document.querySelectorAll("#match-right .match-btn").forEach(b => b.classList.remove("selected")); selRight = { btn, val }; }
  btn.classList.add("selected");
  if (selLeft && selRight) {
    if (selLeft.val === selRight.val) {
      sfxCorrect();
      selLeft.btn.classList.replace("selected", "matched");
      selRight.btn.classList.replace("selected", "matched");
      matchedCount++;
      if (matchedCount === matchPairs.length) document.getElementById("match-status").textContent = "🏆 ยอดเยี่ยม! จับคู่ครบทุกข้อแล้ว";
    } else {
      sfxWrong();
      setTimeout(() => { selLeft?.btn.classList.remove("selected"); selRight?.btn.classList.remove("selected"); }, 300);
    }
    selLeft = null; selRight = null;
  }
}

const glossary = [
  { word: "Raja", mean: "ราชา / กษัตริย์", origin: "บาลี-สันสกฤต (อินเดีย)" },
  { word: "Waktu", mean: "เวลา", origin: "บาลี-สันสกฤต (อินเดีย)" },
  { word: "Upacara", mean: "พิธีกรรม", origin: "บาลี-สันสกฤต (อินเดีย)" },
  { word: "Sekolah", mean: "โรงเรียน", origin: "โปรตุเกส (Escola)" },
  { word: "Meja", mean: "โต๊ะ", origin: "โปรตุเกส (Mesa)" },
  { word: "Halal", mean: "สิ่งที่อนุมัติตามหลักศาสนา", origin: "อาหรับ" }
];
document.getElementById("glossary-body").innerHTML = glossary.map(g =>
  `<tr><td><strong>${g.word}</strong></td><td>${g.mean}</td><td>${g.origin}</td><td><button class="btn btn-secondary btn-sm" onclick="speakWord('${g.word}')">🔊</button></td></tr>`
).join("");
function speakWord(w) { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(w); u.lang = 'ms-MY'; window.speechSynthesis.speak(u); } }

// ==================== แท็บ 4: เพิ่มคำถามเอง ====================
function addCustomQuestion() {
  const topic = document.getElementById("new-q-topic").value;
  const qText = document.getElementById("new-q-text").value.trim();
  const opts = [0,1,2,3].map(i => document.getElementById(`new-q-opt${i}`).value.trim());
  const exp = document.getElementById("new-q-exp").value.trim() || "คำถามเพิ่มเติมจากผู้เรียน";
  if (!qText || opts.some(o => !o)) return alert("กรุณากรอกโจทย์และตัวเลือกให้ครบทั้ง 4 ข้อ");

  const catMap = { "🇮🇳": "อินเดีย", "🕌": "อาหรับ", "🏮": "จีน", "⛵": "ยุโรป", "🇹🇭": "ไทย" };
  const cat = catMap[topic.slice(0, 2)] || "อินเดีย";
  const newQ = { cat, topic, question: qText, options: opts, answer: 0, hint: "คำถามที่สร้างเพิ่มเติม", explanation: exp };
  
  const saved = JSON.parse(localStorage.getItem("malaysia_custom_q") || "[]");
  saved.push(newQ);
  localStorage.setItem("malaysia_custom_q", JSON.stringify(saved));
  allQuestions.push(newQ);
  alert("✅ บันทึกคำถามเรียบร้อยแล้ว! คำถามจะถูกสุ่มรวมในเกมทันที");
  ["new-q-text", "new-q-opt0", "new-q-opt1", "new-q-opt2", "new-q-opt3", "new-q-exp"].forEach(id => document.getElementById(id).value = "");
}
