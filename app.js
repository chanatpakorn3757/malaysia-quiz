// 🔗 [เชื่อมต่อ Google Sheets] วาง Web App URL ของ Google Apps Script ที่นี่ เพื่อให้ตารางอันดับแสดงคะแนนของทุกคนแบบออนไลน์เรียลไทม์
const GOOGLE_SHEET_API_URL = "[https://script.google.com/macros/s/AKfycbxkKd_I8nxNUHSfGQ2sxXpbR2WOmJ4rHatVYDHiZgUSFjlgU1vQXh68uJ1BbWoJa2bOqw/exec](https://script.google.com/macros/s/AKfycbxkKd_I8nxNUHSfGQ2sxXpbR2WOmJ4rHatVYDHiZgUSFjlgU1vQXh68uJ1BbWoJa2bOqw/exec)";

// ==================== คลังข้อสอบ 20 ข้อ (ตัดวงเล็บภาษาอังกฤษในตัวเลือกออกทั้งหมดแล้ว) ====================
const allQuestions = [
  // หมวด 1: วัฒนธรรมอินเดีย (4 ข้อ)
  {
    topic: "🇮🇳 การเผยแพร่วัฒนธรรมอินเดีย",
    question: "วัฒนธรรมอินเดีย (ศาสนาพราหมณ์-ฮินดู และพุทธ) เริ่มเข้ามาในคาบสมุทรมลายูในยุคใดและผ่านบุคคลกลุ่มใด?",
    options: [
      "คริสต์ศตวรรษที่ 1-5 ผ่านพ่อค้าและพราหมณ์ชาวอินเดีย",
      "คริสต์ศตวรรษที่ 13-14 ผ่านนักรบมองโกล",
      "คริสต์ศตวรรษที่ 16 ผ่านนักเดินเรือชาวยุโรป",
      "คริสต์ศตวรรษที่ 19 ผ่านแรงงานเหมืองแร่ดีบุก"
    ],
    answer: 0,
    hint: "อยู่ในช่วง พ.ศ. 543-1043 ผ่านการเดินเรือค้าขาย",
    explanation: "วัฒนธรรมอินเดียเข้ามาในยุคแรกเริ่มช่วงคริสต์ศตวรรษที่ 1-5 ผ่านพ่อค้าและพราหมณ์ชาวอินเดียที่เดินทางมาค้าขาย"
  },
  {
    topic: "🇮🇳 การเผยแพร่วัฒนธรรมอินเดีย",
    question: "ข้อใดคืออิทธิพลของอินเดียด้านระบบการปกครองและพิธีกรรมในราชสำนักของมาเลเซีย?",
    options: [
      "แนวคิดเทวราชา การใช้คำนำหน้าราชา และพิธีบรมราชาภิเษก",
      "การปกครองระบอบสาธารณรัฐและระบบกฎหมายจารีตประเพณี",
      "การจัดตั้งสภาขุนนางแบบตะวันตกและการเลือกตั้งผู้ว่าการรัฐ",
      "ระบบกงสีและการปกครองโดยสุลต่านแบบอาหรับ"
    ],
    answer: 0,
    hint: "เกี่ยวข้องกับแนวคิดสมมติเทพและคำนำหน้ากษัตริย์",
    explanation: "อินเดียส่งอิทธิพลด้านแนวคิดเทวราชา การใช้คำนำหน้า 'Raja' รวมถึงพิธีบรมราชาภิเษก และการใช้น้ำมนต์ประกอบพิธี"
  },
  {
    topic: "🇮🇳 การเผยแพร่วัฒนธรรมอินเดีย",
    question: "คำยืมภาษาบาลี-สันสกฤตในภาษามลายูข้อใดมีความหมายตรงกับภาษาไทยว่า 'เวลา' และ 'พิธี'?",
    options: [
      "วักตู และ อุปาจารา",
      "ราชา และ ทูต",
      "เนอเกอรี และ ราชา",
      "ทูต และ วักตู"
    ],
    answer: 0,
    hint: "วักตู หมายถึง เวลา และ อุปาจารา หมายถึง พิธี",
    explanation: "ภาษามลายูรับคำยืมจากบาลี-สันสกฤตจำนวนมาก เช่น Waktu (เวลา) และ Upacara (พิธี)"
  },
  {
    topic: "🇮🇳 การเผยแพร่วัฒนธรรมอินเดีย",
    question: "โบราณสถานแห่งใดในรัฐเกดะห์ที่สะท้อนถึงอิทธิพลสถาปัตยกรรมแบบฮินดูและพุทธสถานโบราณของอินเดีย?",
    options: [
      "โบราณสถานในหุบเขาบูจัง",
      "ป้อมปราการอา ฟาโมซา",
      "อาคารสตัดธิวส์",
      "มัสยิดจาเม็ก"
    ],
    answer: 0,
    hint: "เป็นแหล่งโบราณคดีในหุบเขาสำคัญของรัฐเกดะห์",
    explanation: "โบราณสถานในหุบเขาบูจัง รัฐเกดะห์ เป็นหลักฐานสำคัญของสถาปัตยกรรมแบบฮินดูและพุทธสถานในมาเลเซีย"
  },

  // หมวด 2: วัฒนธรรมอาหรับ (4 ข้อ)
  {
    topic: "🕌 การเผยแพร่วัฒนธรรมอาหรับ",
    question: "ศาสนาอิสลามและวัฒนธรรมอาหรับเข้ามาเจริญรุ่งเรืองถึงขีดสุดในยุคใด และมีเมืองใดเป็นศูนย์กลาง?",
    options: [
      "ศตวรรษที่ 13-14 รุ่งเรืองถึงขีดสุดในยุคอาณาจักรสุลต่านแห่งมะละกา",
      "ศตวรรษที่ 1-5 รุ่งเรืองในยุคอาณาจักรลังกาสุกะ",
      "ศตวรรษที่ 19 รุ่งเรืองในยุครัฐมลายูภายใต้การปกครองของอังกฤษ",
      "ศตวรรษที่ 17 รุ่งเรืองในยุคอาณานิคมฮอลันดา"
    ],
    answer: 0,
    hint: "เมืองท่าสำคัญในช่องแคบมะละกาช่วงศตวรรษที่ 13-14",
    explanation: "ศาสนาอิสลามเข้ามาในศตวรรษที่ 13-14 ผ่านการค้าของชาวอาหรับและอินเดียมุสลิม และรุ่งเรืองสูงสุดในยุคอาณาจักรสุลต่านแห่งมะละกา"
  },
  {
    topic: "🕌 การเผยแพร่วัฒนธรรมอาหรับ",
    question: "ข้อใดคืออิทธิพลของวัฒนธรรมอาหรับและศาสนาอิสลามที่มีต่อชุดประจำชาติและอาหารของมาเลเซีย?",
    options: [
      "ชุดบาจู มลายู และหลักการอาหารฮาลาล เช่น นาซิ เลอมัก และสะเต๊ะ",
      "ชุดเคบาย่า และอาหารประเภทติ่มซำ",
      "ชุดสูทสากลและวัฒนธรรมการดื่มชายามบ่าย",
      "ชุดผ้าไหมไทยและการรับประทานข้าวเหนียวมะม่วง"
    ],
    answer: 0,
    hint: "ชุดประจำชาติของผู้ชายและผู้หญิงมลายูดั้งเดิม",
    explanation: "วัฒนธรรมอาหรับ-อิสลามส่งอิทธิพลให้เกิดชุดประจำชาติ 'บาจู มลายู' รวมถึงวัฒนธรรมอาหารฮาลาล เช่น นาซิ เลอมัก และสะเต๊ะ"
  },
  {
    topic: "🕌 การเผยแพร่วัฒนธรรมอาหรับ",
    question: "สถาปัตยกรรมสำคัญในกรุงกัวลาลัมเปอร์ที่ได้รับอิทธิพลจากศิลปะอิสลาม-อาหรับตามอินโฟกราฟิกคือสถานที่ใด?",
    options: [
      "มัสยิดจาเม็ก",
      "โบสถ์ไครสต์ มะละกา",
      "วัดพุทธศิลปะไทยในรัฐกลันตัน",
      "ตึกแถวสไตล์ชิโน-โปรตุกีส"
    ],
    answer: 0,
    hint: "มัสยิดเก่าแก่ใจกลางกัวลาลัมเปอร์",
    explanation: "มัสยิดจาเม็ก เป็นตัวอย่างสำคัญของสถาปัตยกรรมมัสยิดในมาเลเซียที่ได้รับอิทธิพลทางศาสนาและศิลปะจากอาหรับ"
  },
  {
    topic: "🕌 การเผยแพร่วัฒนธรรมอาหรับ",
    question: "ตัวอักษรโบราณชนิดใดที่ดัดแปลงมาจากตัวอักษรอาหรับเพื่อใช้เขียนภาษามลายูในอดีต?",
    options: [
      "อักษรยาวี",
      "อักษรเทวนาครี",
      "อักษรโรมัน",
      "อักษรขอมโบราณ"
    ],
    answer: 0,
    hint: "ชื่อเรียกขึ้นต้นด้วยคำว่า ยา...",
    explanation: "พ่อค้าชาวอาหรับนำตัวอักษรอาหรับเข้ามาเผยแพร่และปรับใช้เขียนภาษามลายู เรียกว่า 'อักษรยาวี'"
  },

  // หมวด 3: วัฒนธรรมจีน (4 ข้อ)
  {
    topic: "🏮 วัฒนธรรมจีนในคาบสมุทรมลายู",
    question: "ชาวจีนเข้ามาในคาบสมุทรมลายูใน 2 ช่วงสำคัญตามอินโฟกราฟิกคือช่วงใดบ้าง?",
    options: [
      "ศตวรรษที่ 15 เพื่อการค้ายุคมะละกา และศตวรรษที่ 19-20 เพื่อเป็นแรงงานเหมืองแร่ดีบุกและเกษตรกรรม",
      "ศตวรรษที่ 1-5 เพื่อเผยแพร่ศาสนา และศตวรรษที่ 16 เพื่อยึดครองเมืองท่า",
      "ศตวรรษที่ 10 เพื่อสร้างอาณาจักรศรีวิชัย และศตวรรษที่ 18 เพื่อปฏิวัติอุตสาหกรรม",
      "ศตวรรษที่ 12 เพื่อสร้างนครวัด และศตวรรษที่ 21 เพื่อค้าขายออนไลน์"
    ],
    answer: 0,
    hint: "ยุคแรกคือยุคมะละกา ยุคสองคือยุคเหมืองแร่ดีบุก",
    explanation: "ชาวจีนเข้ามาครั้งแรกในศตวรรษที่ 15 เพื่อเจริญสัมพันธไมตรีและการค้าในยุคมะละกา และหลั่งไหลเข้ามาจำนวนมากในศตวรรษที่ 19-20 เพื่อเป็นแรงงานเหมืองแร่ดีบุก"
  },
  {
    topic: "🏮 วัฒนธรรมจีนในคาบสมุทรมลายู",
    question: "กลุ่มวัฒนธรรมเฉพาะตัวที่เกิดจากการผสมผสานระหว่างชาวจีนและชาวมลายูในคาบสมุทรมลายูเรียกว่าอะไร?",
    options: [
      "บาบ๋า-ย่าหยา หรือ เปอรานากัน",
      "ชาวคริสตัง",
      "ชาวสยาม",
      "ชาวมามัก"
    ],
    answer: 0,
    hint: "ขึ้นต้นด้วยคำว่า บาบ๋า...",
    explanation: "กลุ่มวัฒนธรรมเฉพาะตัวที่ผสมผสานจีนและมลายูคือ 'บาบ๋า-ย่าหยา' หรือ 'เปอรานากัน' ซึ่งมีเอกลักษณ์ทั้งอาหารญอนยาและการแต่งกาย"
  },
  {
    topic: "🏮 วัฒนธรรมจีนในคาบสมุทรมลายู",
    question: "เครื่องแต่งกายสตรีที่เป็นเอกลักษณ์ของวัฒนธรรมจีน-มลายูตามอินโฟกราฟิกคือชุดใด?",
    options: [
      "ชุดเคบาย่า และชุดบาจูปันจัง",
      "ชุดบาจู มลายู",
      "ชุดส่าหรี",
      "ชุดกี่เพ้า"
    ],
    answer: 0,
    hint: "เสื้อลูกไม้เข้ารูปคู่กับผ้าถุงปาเต๊ะ",
    explanation: "อิทธิพลด้านเครื่องแต่งกายของวัฒนธรรมจีน-มลายู คือ ชุดเคบาย่า และชุดบาจูปันจัง"
  },
  {
    topic: "🏮 วัฒนธรรมจีนในคาบสมุทรมลายู",
    question: "เทศกาลสำคัญของชาวจีนที่กลายเป็นส่วนหนึ่งของวัฒนธรรมและวันหยุดในมาเลเซียตามอินโฟกราฟิกคือเทศกาลใด?",
    options: [
      "เทศกาลตรุษจีน และเทศกาลไหว้พระจันทร์",
      "เทศกาลไทปูซัม และเทศกาลดิวาลี",
      "เทศกาลสงกรานต์ และเทศกาลลอยกระทง",
      "เทศกาลฮารีรายอ และเทศกาลคริสต์มาส"
    ],
    answer: 0,
    hint: "เทศกาลขึ้นปีใหม่จีนและเทศกาลชมจันทร์พร้อมขนมไหว้พระจันทร์",
    explanation: "ชาวจีนนำเทศกาลตรุษจีน เทศกาลไหว้พระจันทร์ รวมถึงความเชื่อศาสนาพุทธ-เต๋าเข้ามาเผยแพร่ในมาเลเซีย"
  },

  // หมวด 4: มรดกทางวัฒนธรรมของโปรตุเกส ฮอลันดา และอังกฤษ (4 ข้อ)
  {
    topic: "⛵ มรดกโปรตุเกส ฮอลันดา และอังกฤษ",
    question: "ชาติตะวันตกชาติใดเข้ายึดครองมะละกาเป็นชาติแรกในปี ค.ศ. 1511 และทำให้เกิดลูกครึ่งชาวคริสตัง?",
    options: [
      "โปรตุเกส เกิดภาษาปาเปียคริสตัง และเผยแพร่ศาสนาคริสต์นิกายโรมันคาทอลิก",
      "ฮอลันดา สร้างโบสถ์ไครสต์ มะละกา",
      "อังกฤษ วางรากฐานระบบกฎหมายคอมมอนลอว์",
      "สเปน เผยแพร่ภาษาสเปนและระบำฟลามิงโก"
    ],
    answer: 0,
    hint: "ชาติเดียวกับที่สร้างป้อมอา ฟาโมซา",
    explanation: "โปรตุเกสยึดครองมะละกาในปี ค.ศ. 1511 เกิดเป็นมรดกชาวคริสตัง (ลูกครึ่งโปรตุเกส-มลายู) ที่พูดภาษาปาเปียคริสตัง"
  },
  {
    topic: "⛵ มรดกโปรตุเกส ฮอลันดา และอังกฤษ",
    question: "โบสถ์ไครสต์ มะละกา หรือตึกแดง ซึ่งอดีตเคยเป็นโบสถ์นิกายดัตช์ปฏิรูป เป็นมรดกทางสถาปัตยกรรมของชาติใด?",
    options: [
      "ฮอลันดา ซึ่งเข้ามาปกครองต่อในปี ค.ศ. 1641",
      "โปรตุเกส ซึ่งเข้ามาปกครองในปี ค.ศ. 1511",
      "อังกฤษ ซึ่งเข้ามาปกครองในปี ค.ศ. 1824",
      "อาหรับ ซึ่งเข้ามาค้าขายในศตวรรษที่ 13"
    ],
    answer: 0,
    hint: "เข้ามาปกครองมะละกาต่อจากโปรตุเกสในปี ค.ศ. 1641",
    explanation: "ฮอลันดา (ดัตช์) เข้ามาปกครองมะละกาต่อจากโปรตุเกสในปี ค.ศ. 1641 และสร้างโบสถ์ไครสต์ มะละกา (ตึกแดง) ไว้"
  },
  {
    topic: "⛵ มรดกโปรตุเกส ฮอลันดา และอังกฤษ",
    question: "ข้อใดคือมรดกทางวัฒนธรรมและโครงสร้างพื้นฐานที่อังกฤษทิ้งไว้ให้แก่มาเลเซียตั้งแต่ปี ค.ศ. 1824?",
    options: [
      "ภาษาอังกฤษ ระบบกฎหมายคอมมอนลอว์ โรงเรียนสมัยใหม่ และกีฬาฟุตบอล-คริกเก็ต",
      "ภาษาปาเปียคริสตัง และศาสนาคริสต์นิกายโรมันคาทอลิก",
      "แนวคิดเทวราชา และคำยืมภาษาสันสกฤต",
      "การแสดงมะโย่ง และหนังตะลุง"
    ],
    answer: 0,
    hint: "ระบบกฎหมายคอมมอนลอว์และกีฬาคริกเก็ต",
    explanation: "อังกฤษ (ค.ศ. 1824) วางรากฐานภาษาอังกฤษ ระบบกฎหมายคอมมอนลอว์ โรงเรียนสมัยใหม่ รวมถึงกีฬาฟุตบอลและคริกเก็ต"
  },
  {
    topic: "⛵ มรดกโปรตุเกส ฮอลันดา และอังกฤษ",
    question: "คำศัพท์พื้นฐานในภาษามลายู เช่น 'เซอโกละห์' ที่แปลว่าโรงเรียน และ 'เมจา' ที่แปลว่าโต๊ะ ยืมมาจากภาษาของชาติใด?",
    options: [
      "ภาษาโปรตุเกส",
      "ภาษาอังกฤษ",
      "ภาษาดัตช์",
      "ภาษาอาหรับ"
    ],
    answer: 0,
    hint: "ชาติตะวันตกชาติแรกที่เข้ามายึดครองมะละกา",
    explanation: "คำว่า Sekolah (โรงเรียน) และ Meja (โต๊ะ) เป็นคำยืมจากภาษาโปรตุเกสที่เข้ามาปะปนในภาษามลายู"
  },

  // หมวด 5: มรดกทางวัฒนธรรมของไทยในมาเลเซีย (4 ข้อ)
  {
    topic: "🇹🇭 มรดกทางวัฒนธรรมของไทยในมาเลเซีย",
    question: "มรดกทางวัฒนธรรมของไทยในมาเลเซียปรากฏอย่างเด่นชัดในรัฐทางตอนเหนือรัฐใดบ้าง?",
    options: [
      "กลันตัน ตรังกานู เกดะห์ และปะลิส",
      "ยะโฮร์ มะละกา และเนกรีเซมบิลัน",
      "ซาบาห์ และซาราวัก",
      "สลังงอร์ และปาหัง"
    ],
    answer: 0,
    hint: "4 รัฐที่อยู่ติดกับชายแดนภาคใต้ของประเทศไทย",
    explanation: "วัฒนธรรมไทยเข้ามาผ่านการติดต่อค้าขายและความสัมพันธ์ทางประวัติศาสตร์ โดยเฉพาะในรัฐกลันตัน ตรังกานู เกดะห์ และปะลิส"
  },
  {
    topic: "🇹🇭 มรดกทางวัฒนธรรมของไทยในมาเลเซีย",
    question: "ศิลปะการแสดงพื้นเมืองในรัฐกลันตันของมาเลเซียที่มีความคล้ายคลึงกับศิลปะทางภาคใต้ของไทยคือการแสดงใด?",
    options: [
      "มะโย่ง และ หนังตะลุง",
      "ระบำบราโย",
      "การเชิดสิงโต",
      "ระบำหน้าท้องอาหรับ"
    ],
    answer: 0,
    hint: "ขึ้นต้นด้วย มะโย่ง และ หนัง...",
    explanation: "รัฐกลันตันมีศิลปะการแสดง 'มะโย่ง' และ 'หนังตะลุง' ที่มีความคล้ายคลึงกับศิลปะการแสดงทางภาคใต้ของไทย"
  },
  {
    topic: "🇹🇭 มรดกทางวัฒนธรรมของไทยในมาเลเซีย",
    question: "กลุ่มชาติพันธุ์ชาวสยามที่อาศัยอยู่ในรัฐทางตอนเหนือของมาเลเซียยังคงรักษาวัฒนธรรมไทยด้านใดไว้อย่างเหนียวแน่น?",
    options: [
      "ภาษาไทย พุทธศาสนาแบบไทย และวัดพุทธศิลปะไทย",
      "ศาสนาคริสต์นิกายโรมันคาทอลิกและภาษาโปรตุเกส",
      "ประเพณีเชิดสิงโตและเทศกาลไหว้พระจันทร์",
      "การแต่งกายชุดส่าหรีและเทศกาลไทปูซัม"
    ],
    answer: 0,
    hint: "วัดวาอาราม ภาษาพูด และศาสนาประจำชาติไทย",
    explanation: "ชุมชนชาวสยามในมาเลเซียยังคงรักษาภาษาไทย วัฒนธรรมไทย และพุทธศาสนาแบบไทยไว้ได้อย่างเหนียวแน่น"
  },
  {
    topic: "🇹🇭 มรดกทางวัฒนธรรมของไทยในมาเลเซีย",
    question: "วัฒนธรรมไทยแพร่หลายเข้าสู่รัฐทางตอนเหนือของมาเลเซียผ่านช่องทางใดเป็นหลักตามอินโฟกราฟิก?",
    options: [
      "การติดต่อค้าขายและความสัมพันธ์ทางประวัติศาสตร์อย่างยาวนานตามแนวชายแดน",
      "การส่งกองทัพเรือเข้ายึดครองช่องแคบมะละกา",
      "การอพยพแรงงานไปทำงานเหมืองแร่ดีบุกในยุคอังกฤษ",
      "การเผยแพร่ศาสนาอิสลามของพ่อค้าทางทะเล"
    ],
    answer: 0,
    hint: "พื้นที่ชายแดนติดต่อกันทำให้เกิดการแลกเปลี่ยนอย่างเป็นธรรมชาติ",
    explanation: "วัฒนธรรมไทยเข้ามาอย่างเป็นธรรมชาติผ่านการติดต่อค้าขายและความสัมพันธ์ทางประวัติศาสตร์อย่างยาวนานของพื้นที่ติดชายแดน"
  }
];

// ==================== ตัวแปรสถานะเกม ====================
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let playerInfo = { name: "", room: "", number: "" };
let timerInterval = null;
let elapsedSeconds = 0;
let isFrozen = false;
let isBetActive = false;
let latestRecordId = null;
let allLeaderboardData = [];
let soundEnabled = true;

// ==================== เสียงเอฟเฟกต์ & ธีม ====================
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, type, duration) {
  if (!soundEnabled) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}
function sfxCorrect() { playTone(523.25, 'sine', 0.15); setTimeout(() => playTone(659.25, 'sine', 0.25), 100); }
function sfxWrong() { playTone(200, 'sawtooth', 0.3); }
function sfxWin() { [523, 659, 783, 1046].forEach((f, i) => setTimeout(() => playTone(f, 'triangle', 0.25), i * 120)); }

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById("sound-toggle").textContent = soundEnabled ? "🔊" : "🔇";
}

function toggleDarkMode() {
  const isDark = document.body.classList.toggle("dark-mode");
  document.getElementById("theme-toggle").textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("malaysia_quiz_dark", isDark ? "1" : "0");
}
if (localStorage.getItem("malaysia_quiz_dark") === "1") toggleDarkMode();

// ==================== ตรวจสอบความถูกต้องของข้อมูล (Verification) ====================
function validateInputs() {
  let isValid = true;
  const fields = [
    { inputId: "player-name", errId: "err-name" },
    { inputId: "player-room", errId: "err-room" },
    { inputId: "player-number", errId: "err-number" }
  ];

  for (let i = fields.length - 1; i >= 0; i--) {
    const el = document.getElementById(fields[i].inputId);
    const errEl = document.getElementById(fields[i].errId);
    if (!el.value.trim()) {
      el.classList.remove("input-error");
      void el.offsetWidth;
      el.classList.add("input-error");
      errEl.classList.remove("hidden");
      el.focus();
      isValid = false;
    } else {
      clearError(fields[i].inputId, fields[i].errId);
    }
  }

  if (!isValid) sfxWrong();
  return isValid;
}

function clearError(inputId, errId) {
  document.getElementById(inputId).classList.remove("input-error");
  document.getElementById(errId).classList.add("hidden");
}

// ==================== เริ่มทำแบบทดสอบ (บังคับ 20 ข้อ) ====================
function startQuiz() {
  if (!validateInputs()) return;

  playerInfo = {
    name: document.getElementById("player-name").value.trim(),
    room: document.getElementById("player-room").value.trim(),
    number: document.getElementById("player-number").value.trim()
  };

  // สุ่มลำดับข้อสอบทั้งหมด 20 ข้อ
  currentQuestions = [...allQuestions].sort(() => 0.5 - Math.random()).slice(0, 20);
  currentIndex = 0;
  score = 0;
  correctCount = 0;
  elapsedSeconds = 0;
  isFrozen = false;

  ["ll-5050", "ll-freeze", "ll-hint"].forEach(id => document.getElementById(id).disabled = false);

  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");

  startTimer();
  showQuestion();
}

function formatTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, '0');
  const s = (sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function startTimer() {
  clearInterval(timerInterval);
  document.getElementById("timer-display").textContent = "00:00";
  timerInterval = setInterval(() => {
    if (!isFrozen) {
      elapsedSeconds++;
      document.getElementById("timer-display").textContent = formatTime(elapsedSeconds);
    }
  }, 1000);
}

function showQuestion() {
  isBetActive = false;
  document.getElementById("ll-bet").classList.remove("active-bet");
  document.getElementById("bet-warning").classList.add("hidden");
  document.getElementById("hint-box").classList.add("hidden");
  document.getElementById("explanation-box").classList.add("hidden");
  document.getElementById("next-btn").classList.add("hidden");

  const q = currentQuestions[currentIndex];
  document.getElementById("question-counter").textContent = `ข้อที่ ${currentIndex + 1} / ${currentQuestions.length}`;
  document.getElementById("score-counter").textContent = `คะแนน: ${score}`;
  document.getElementById("progress-fill").style.width = `${(currentIndex / currentQuestions.length) * 100}%`;
  document.getElementById("topic-badge").textContent = q.topic;
  document.getElementById("question-text").textContent = q.question;

  const optionsDiv = document.getElementById("options-container");
  optionsDiv.innerHTML = "";

  // สุ่มลำดับตัวเลือก
  const mappedOptions = q.options.map((text, idx) => ({
    text: text,
    isCorrect: idx === q.answer
  })).sort(() => 0.5 - Math.random());

  mappedOptions.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${i + 1}. ${opt.text}`;
    btn.dataset.rawText = opt.text;
    btn.onclick = () => selectAnswer(btn, opt.isCorrect, q);
    optionsDiv.appendChild(btn);
  });
}

// ==================== ตัวช่วยและปุ่มเดิมพัน x2 (ถูก +2 / ผิด -2) ====================
function use5050() {
  document.getElementById("ll-5050").disabled = true;
  const q = currentQuestions[currentIndex];
  const correctText = q.options[q.answer];
  const buttons = Array.from(document.querySelectorAll(".option-btn"));
  const wrongButtons = buttons.filter(b => b.dataset.rawText !== correctText).sort(() => 0.5 - Math.random()).slice(0, 2);
  wrongButtons.forEach(b => {
    b.disabled = true;
    b.style.opacity = "0.25";
  });
}

function useFreeze() {
  document.getElementById("ll-freeze").disabled = true;
  isFrozen = true;
  const timerEl = document.getElementById("timer-display");
  timerEl.style.color = "#0284c7";
  setTimeout(() => {
    isFrozen = false;
    timerEl.style.color = "";
  }, 10000);
}

function useHint() {
  document.getElementById("ll-hint").disabled = true;
  const hintBox = document.getElementById("hint-box");
  hintBox.innerHTML = `<strong>💡 คำใบ้:</strong> ${currentQuestions[currentIndex].hint}`;
  hintBox.classList.remove("hidden");
}

function toggleBet() {
  isBetActive = !isBetActive;
  document.getElementById("ll-bet").classList.toggle("active-bet", isBetActive);
  document.getElementById("bet-warning").classList.toggle("hidden", !isBetActive);
}

function speakQuestion() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentQuestions[currentIndex].question);
    utterance.lang = 'th-TH';
    window.speechSynthesis.speak(utterance);
  }
}

// ==================== ตรวจคำตอบ ====================
function selectAnswer(selectedBtn, isCorrect, q) {
  const buttons = document.querySelectorAll(".option-btn");
  const correctText = q.options[q.answer];

  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.rawText === correctText) {
      btn.classList.add("correct");
    }
  });

  let scoreChangeText = "";
  if (isCorrect) {
    sfxCorrect();
    correctCount++;
    const points = isBetActive ? 2 : 1;
    score += points;
    scoreChangeText = isBetActive ? " (เดิมพันสำเร็จ! +2 คะแนน)" : " (+1 คะแนน)";
  } else {
    sfxWrong();
    selectedBtn.classList.add("wrong");
    if (isBetActive) {
      score -= 2; // ลดคะแนน 2 เท่า (-2 คะแนน)
      scoreChangeText = " (เดิมพันพลาด! ถูกหัก -2 คะแนน)";
    } else {
      scoreChangeText = " (0 คะแนน)";
    }
  }

  document.getElementById("score-counter").textContent = `คะแนน: ${score}`;

  const expBox = document.getElementById("explanation-box");
  expBox.innerHTML = `<strong>📖 เฉลย${scoreChangeText}:</strong> ${q.explanation}`;
  expBox.classList.remove("hidden");

  const nextBtn = document.getElementById("next-btn");
  nextBtn.textContent = currentIndex + 1 < currentQuestions.length ? "ข้อถัดไป ➔" : "ดูผลคะแนนและตารางอันดับ 🏆";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < currentQuestions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
}

// ==================== จบเกม & ตารางอันดับรวมทุกคน ====================
async function finishQuiz() {
  clearInterval(timerInterval);
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("summary-card").classList.remove("hidden");
  document.getElementById("result-screen").classList.remove("hidden");

  document.getElementById("result-student-info").textContent = `${playerInfo.name} | ห้อง ${playerInfo.room} | เลขที่ ${playerInfo.number}`;
  document.getElementById("final-score").textContent = score;
  document.getElementById("final-detail").textContent = `ตอบถูก ${correctCount}/20 ข้อ • ใช้เวลาทั้งหมด ${formatTime(elapsedSeconds)}`;

  if (correctCount >= 16) {
    sfxWin();
    launchConfetti();
  }

  const record = {
    id: Date.now(),
    name: playerInfo.name,
    room: playerInfo.room,
    number: playerInfo.number,
    score: score,
    time: elapsedSeconds
  };
  latestRecordId = record.id;

  // บันทึกลง LocalStorage (เก็บทุกคน ไม่จำกัดแค่ 10 คน)
  const localData = JSON.parse(localStorage.getItem("malaysia_all_players_v3") || "[]");
  localData.push(record);
  localStorage.setItem("malaysia_all_players_v3", JSON.stringify(localData));

  // ส่งขึ้น Google Sheets หากตั้งค่า URL ไว้
  if (GOOGLE_SHEET_API_URL) {
    document.getElementById("sync-status").textContent = "⏳ กำลังส่งคะแนนเข้าตารางรวมทุกคน...";
    try {
      await fetch(GOOGLE_SHEET_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
    } catch (e) {
      console.error(e);
    }
  }

  await loadLeaderboard();
}

async function loadLeaderboard() {
  const statusEl = document.getElementById("sync-status");
  if (GOOGLE_SHEET_API_URL) {
    statusEl.textContent = "⏳ กำลังอัปเดตอันดับของทุกคน...";
    try {
      const res = await fetch(GOOGLE_SHEET_API_URL);
      const onlineData = await res.json();
      allLeaderboardData = onlineData;
      statusEl.textContent = "🟢 ตารางอันดับออนไลน์ (แสดงทุกคน)";
    } catch (e) {
      allLeaderboardData = JSON.parse(localStorage.getItem("malaysia_all_players_v3") || "[]");
      statusEl.textContent = "⚠️ ออฟไลน์ (แสดงข้อมูลที่บันทึกในเครื่อง)";
    }
  } else {
    allLeaderboardData = JSON.parse(localStorage.getItem("malaysia_all_players_v3") || "[]");
    statusEl.textContent = "📌 ตารางอันดับผู้เล่นทั้งหมด (บันทึกในเครื่อง)";
  }

  // เรียงจากคะแนนสูงสุด -> เวลาที่ใช้น้อยที่สุด
  allLeaderboardData.sort((a, b) => {
    if (Number(b.score) !== Number(a.score)) return Number(b.score) - Number(a.score);
    return Number(a.time) - Number(b.time);
  });

  filterLeaderboardTable();
}

function filterLeaderboardTable() {
  const keyword = document.getElementById("search-player").value.trim().toLowerCase();
  const tbody = document.getElementById("leaderboard-body");
  tbody.innerHTML = "";

  // จัดอันดับจริงก่อนกรอง
  const rankedList = allLeaderboardData.map((item, idx) => ({ ...item, realRank: idx + 1 }));
  const filtered = rankedList.filter(r =>
    String(r.name).toLowerCase().includes(keyword) ||
    String(r.room).toLowerCase().includes(keyword) ||
    String(r.number).toLowerCase().includes(keyword)
  );

  document.getElementById("total-players-count").textContent = rankedList.length;

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:20px; color:#64748b;">ยังไม่มีข้อมูลผู้เล่น</td></tr>`;
    return;
  }

  filtered.forEach(r => {
    const tr = document.createElement("tr");
    if (r.id && r.id === latestRecordId) tr.className = "highlight-row";

    let rankDisplay = r.realRank;
    if (r.realRank === 1) rankDisplay = "🥇 1";
    else if (r.realRank === 2) rankDisplay = "🥈 2";
    else if (r.realRank === 3) rankDisplay = "🥉 3";

    tr.innerHTML = `
      <td><strong>${rankDisplay}</strong></td>
      <td>${r.name}</td>
      <td>${r.room}</td>
      <td>${r.number}</td>
      <td><strong>${r.score}</strong></td>
      <td>${formatTime(Number(r.time))}</td>
    `;
    tbody.appendChild(tr);
  });
}

function openLeaderboardScreen() {
  latestRecordId = null;
  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("summary-card").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");
  loadLeaderboard();
}

function resetToHome() {
  clearInterval(timerInterval);
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("start-screen").classList.remove("hidden");
}

// ==================== คัดลอกส่งครู & ดาวน์โหลดการ์ด & พลุ ====================
function copyResultText() {
  const text = `🇲🇾 ผลทดสอบวัฒนธรรมต่างชาติในมาเลเซีย (20 ข้อ)\n👤 ชื่อ: ${playerInfo.name}\n🏫 ห้อง: ${playerInfo.room} | เลขที่: ${playerInfo.number}\n🏆 คะแนนที่ได้: ${score} คะแนน (ตอบถูก ${correctCount}/20 ข้อ)\n⏱️ เวลาที่ใช้: ${formatTime(elapsedSeconds)}`;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById("copy-btn");
    btn.textContent = "✅ คัดลอกเรียบร้อย!";
    setTimeout(() => { btn.textContent = "📋 คัดลอกผลส่งครู"; }, 2500);
  });
}

function downloadScoreCard() {
  const c = document.getElementById("score-canvas");
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 800, 450);
  grad.addColorStop(0, "#0032a0");
  grad.addColorStop(1, "#1e1b4b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 800, 450);

  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 10;
  ctx.strokeRect(20, 20, 760, 410);

  ctx.fillStyle = "#facc15";
  ctx.font = "bold 28px Prompt, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("เกียรติบัตรแบบทดสอบวัฒนธรรมต่างชาติในมาเลเซีย", 400, 80);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px Prompt, sans-serif";
  ctx.fillText(playerInfo.name, 400, 165);

  ctx.fillStyle = "#93c5fd";
  ctx.font = "24px Prompt, sans-serif";
  ctx.fillText(`ห้อง ${playerInfo.room}   •   เลขที่ ${playerInfo.number}`, 400, 210);

  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(140, 240, 520, 100);

  ctx.fillStyle = "#fde047";
  ctx.font = "bold 34px Prompt, sans-serif";
  ctx.fillText(`คะแนน: ${score}  |  เวลา: ${formatTime(elapsedSeconds)}`, 400, 302);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "16px Prompt, sans-serif";
  ctx.fillText(`ตอบถูก ${correctCount}/20 ข้อ • บันทึกผลวันที่ ${new Date().toLocaleDateString('th-TH')}`, 400, 390);

  const link = document.createElement("a");
  link.download = `ผลคะแนน_${playerInfo.room}_เลขที่${playerInfo.number}_${playerInfo.name}.png`;
  link.href = c.toDataURL("image/png");
  link.click();
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#0032a0", "#facc15", "#ef4444", "#10b981", "#ffffff"];
  const pieces = Array.from({ length: 100 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    w: 10,
    h: 10,
    c: colors[Math.floor(Math.random() * colors.length)],
    s: Math.random() * 4 + 2
  }));
  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      p.y += p.s;
    });
    if (++frames < 150) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}
