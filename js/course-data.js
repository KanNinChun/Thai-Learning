import { THAI_DICTIONARY } from "../thai-dictionary.js";
import { BASE_VOCAB_BY_CATEGORY } from "../thai-vocab.js";
import { PRACTICAL_SENTENCES } from "../thai-sentences.js";

const normalizeMeaning = (value) =>
  String(value || "")
    .replace(/（日常延伸）/g, "")
    .trim();

const vocabByTh = new Map();
const optInCoreWords = [];
for (const cards of Object.values(BASE_VOCAB_BY_CATEGORY)) {
  for (const card of cards) {
    if (!card || !card.th) continue;
    if (!vocabByTh.has(card.th)) vocabByTh.set(card.th, card);
    if (card.courseCore) optInCoreWords.push(card.th);
  }
}

const sentenceByTh = new Map(
  PRACTICAL_SENTENCES.filter((sentence) => sentence && sentence.th).map(
    (sentence) => [sentence.th, sentence],
  ),
);

const CORE_WORD_TH = [
  "คน",
  "ที่",
  "วัน",
  "เวลา",
  "เงิน",
  "น้ำ",
  "ข้าว",
  "อาหาร",
  "บ้าน",
  "ทำงาน",
  "เรียน",
  "ภาษาไทย",
  "เพื่อน",
  "ครอบครัว",
  "รัก",
  "ชอบ",
  "อยาก",
  "ต้อง",
  "ไป",
  "มา",
  "กลับ",
  "กิน",
  "ดื่ม",
  "นอน",
  "ดู",
  "ฟัง",
  "พูด",
  "ซื้อ",
  "ขาย",
  "จ่าย",
  "รอ",
  "ช่วย",
  "เข้าใจ",
  "รู้",
  "คิดถึง",
  "เป็นห่วง",
  "ดี",
  "ไม่ดี",
  "อร่อย",
  "แพง",
  "ถูก",
  "ใกล้",
  "ไกล",
  "ร้อน",
  "หนาว",
  "เร็ว",
  "ช้า",
  "ง่าย",
  "ยาก",
  "มาก",
  "น้อย",
  "นี่",
  "นั้น",
  "อะไร",
  "ที่ไหน",
  "เมื่อไหร่",
  "ทำไม",
  "ยังไง",
  "เท่าไหร่",
  "เพราะ",
];

const CORE_WORD_FALLBACK = {
  "ทำงาน": { rom: "tham-ngaan", cn: "工作" },
  "ภาษาไทย": { rom: "phaa-sǎa thai", cn: "泰語" },
  "ครอบครัว": { rom: "khrâawp-khrua", cn: "家庭" },
  "คิดถึง": { rom: "khít-thʉ̌ng", cn: "想念" },
  "เป็นห่วง": { rom: "pen hùang", cn: "擔心" },
  "ไม่ดี": { rom: "mâi dee", cn: "不好" },
  "เมื่อไหร่": { rom: "mʉ̂ʉa-rài", cn: "何時" },
  "ที่ไหน": { rom: "thîi-nǎi", cn: "哪裡" },
  "ยังไง": { rom: "yang-ngai", cn: "怎麼" },
};

function resolveCoreWord(th) {
  const vocab = vocabByTh.get(th);
  if (vocab && vocab.rom && vocab.cn) {
    return { th, rom: vocab.rom, cn: normalizeMeaning(vocab.cn) };
  }
  const dict = THAI_DICTIONARY[th];
  if (dict && dict.rom && dict.cn && dict.cn !== "待補詞義") {
    return { th, rom: dict.rom, cn: dict.cn };
  }
  const fallback = CORE_WORD_FALLBACK[th];
  if (fallback) {
    return { th, rom: fallback.rom, cn: fallback.cn };
  }
  return { th, rom: "", cn: "待補詞義" };
}

const seenCoreWords = new Set();
export const COURSE_CORE_WORDS = [...CORE_WORD_TH, ...optInCoreWords]
  .filter((th) => {
    if (!th || seenCoreWords.has(th)) return false;
    seenCoreWords.add(th);
    return true;
  })
  .map(resolveCoreWord);

const PHRASE_DEFINITIONS = [
  ["ขอ...หน่อย", "請給我…", "khǎw ... nòi"],
  ["ช่วย...หน่อย", "請幫忙…", "chûai ... nòi"],
  ["...ได้ไหม", "可以…嗎", "... dâi mǎi"],
  ["ไม่ใส่...", "不要加…", "mâi sài ..."],
  ["ไม่ต้อง...", "不用…", "mâi tâwng ..."],
  ["ขอโทษที่...", "抱歉…", "khǎw-thôot thîi ..."],
  ["ไป...ยังไง", "去…怎麼走", "pai ... yang-ngai"],
  ["อยู่ที่ไหน", "在哪裡", "yùu thîi-nǎi"],
  ["เท่าไหร่", "多少錢", "thâo-rài"],
  ["ลดได้ไหม", "可以便宜嗎", "lót dâi mǎi"],
  ["จ่ายบัตรได้ไหม", "可以刷卡嗎", "jàai bàt dâi mǎi"],
  ["ขอใบเสร็จ", "要收據", "khǎw bai-sèt"],
  ["เช็กบิล", "買單", "chék bin"],
  ["ห่อกลับบ้าน", "打包", "hàw glàp bâan"],
  ["ไม่เผ็ด / เผ็ดน้อย", "不辣／小辣", "mâi phèt / phèt náwy"],
  ["แพ้อาหารทะเล", "海鮮過敏", "phɛ́ɛ aa-hǎan thá-lee"],
  ["ขอน้ำเปล่า", "要白開水", "khǎw náam plàao"],
  ["ขอเมนู", "要菜單", "khǎw mee-nuu"],
  ["เปิดมิเตอร์", "請跳表", "bpòet mí-dtôo"],
  ["จอดตรงนี้", "停這裡", "jàawt trong níi"],
  ["ลงป้ายหน้า", "下一站下", "long bpâai nâa"],
  ["ใช้เวลากี่นาที", "要幾分鐘", "chái wee-laa gì naa-thii"],
  ["ใกล้ไหม", "近嗎", "glâi mǎi"],
  ["ขอเช็กอิน", "我要入住", "khǎw chék-in"],
  ["มีห้องว่างไหม", "有空房嗎", "mii hâwng wâang mǎi"],
  ["...หาย", "…不見了", "... hǎai"],
  ["ช่วยด้วย", "幫幫忙", "chûai dûai"],
  ["พูดช้าๆ หน่อย", "說慢一點", "phûut cháa-cháa nòi"],
  ["พูดอีกครั้ง", "再說一次", "phûut ìik khráng"],
  ["ไม่เข้าใจ", "不懂", "mâi khâo-jai"],
];

export const COURSE_PHRASES = PHRASE_DEFINITIONS.map(([th, cn, rom]) => {
  const sentence = sentenceByTh.get(th);
  const dict = THAI_DICTIONARY[th];
  if (sentence && sentence.rom && sentence.cn) {
    return { th, cn: sentence.cn, rom: sentence.rom };
  }
  if (dict && dict.rom && dict.cn && dict.cn !== "待補詞義") {
    return { th, cn, rom: dict.rom };
  }
  return { th, cn, rom };
});

export const MISSING_COURSE_WORDS = COURSE_CORE_WORDS.filter(
  (word) => !word.rom || word.cn === "待補詞義",
);

export function renderCourseCoreWords(container) {
  if (!container) return;
  container.innerHTML = COURSE_CORE_WORDS.map(
    (word) => `
      <div class="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2">
        <span class="thai">${word.th}</span>
        <span class="rom text-[11px] font-mono text-teal-600/90 dark:text-teal-300/90 ml-1">${word.rom}</span>
        <span class="cn-text">${word.cn}</span>
      </div>`,
  ).join("");
}

export function renderCoursePhrases(table) {
  if (!table) return;
  const tbody = table.tBodies[0];
  if (!tbody) return;
  tbody.innerHTML = COURSE_PHRASES.map(
    (phrase) => `
      <tr>
        <td class="thai">${phrase.th}</td>
        <td class="cn-text">${phrase.cn}</td>
        <td class="text-xs font-mono text-teal-600/90 dark:text-teal-300/90">${phrase.rom}</td>
      </tr>`,
  ).join("");
  if (!table.tHead) {
    const thead = document.createElement("thead");
    thead.innerHTML =
      '<tr><th scope="col">泰文</th><th scope="col">中文</th><th scope="col">羅馬拼音</th></tr>';
    table.prepend(thead);
  }
}

// Course-only text that has no exact shared dictionary/sentence match.
// Shared data is preferred by resolveCourseRom() before this fallback.
export const COURSE_TEXT_FALLBACK = {
      "สวัสดีครับ สบายดีไหม": "sà-wàt-dee khráp · sà-baai dee mǎi",
      "สบายดีค่ะ ขอบคุณค่ะ": "sà-baai dee khâ · khàwp-khun khâ",
      "ยินดีที่ได้รู้จักครับ": "yin-dee thîi dâi rúu-jàk khráp",
      "เช่นกันค่ะ แล้วเจอกันนะคะ": "chên-kan khâ · láew joer gan ná khá",
      "สวัสดีครับ คุณชื่ออะไร": "sà-wàt-dee khráp · khun chûe à-rai",
      "ฉันชื่อมาลีค่ะ มาจากเชียงใหม่": "chǎn chûe maa-lii khâ · maa jàak chiang-mài",
      "คุณทำงานอะไรครับ": "khun tham-ngaan à-rai khráp",
      "เป็นครูค่ะ อายุสามสิบปี": "pen khruu khâ · aa-yú sǎam-sìp bpii",
      "อันนี้เท่าไหร่ครับ": "an níi thâo-rài khráp",
      "สองร้อยบาทค่ะ": "sǎawng ráwy bàat khâ",
      "ลดหน่อยได้ไหมครับ": "lót nòi dâi mǎi khráp",
      "งั้นหนึ่งร้อยแปดสิบบาทแล้วกัน": "ngán nùeng ráwy pàet-sìp bàat láew gan",
      "พรุ่งนี้ว่างไหมครับ": "phrûng-née wâang mǎi khráp",
      "ว่างตอนบ่ายค่ะ นัดกี่โมงดี": "wâang tawn bàai khâ · nát gì moong dee",
      "บ่ายสองนะครับ": "bàai sǎawng ná khráp",
      "ได้ค่ะ แล้วเจอกัน": "dâi khâ · láew joer gan",
      "พี่ครับ ขอเมนูหน่อยครับ": "phîi khráp · khǎw mee-nuu nòi khráp",
      "ได้ครับ จะกินอะไรดี": "dâi khráp · jà gin à-rai dee",
      "ขอผัดไทยไม่ใส่ผักชี เผ็ดน้อยครับ": "khǎw phàt-thai mâi sài phàk-chee · phèt náwy khráp",
      "ได้ครับ รอแป๊บนึงนะครับ": "dâi khráp · raw pǽp-nueng ná khráp",
      "พี่ครับ ไปอโศกครับ เปิดมิเตอร์นะครับ": "phîi khráp · pai à-sòok khráp · bpòet mí-dtôo ná khráp",
      "ได้ครับ แต่ตอนนี้รถติดมาก": "dâi khráp · tàe tawn níi rót tìt mâak",
      "ประมาณกี่นาทีถึงครับ": "prà-maan gì naa-thii thǔeng khráp",
      "ถ้ารถไม่ติดประมาณยี่สิบนาที": "thâa rót mâi tìt prà-maan yîi-sìp naa-thii",
      "ช่วยด้วยครับ กระเป๋าสตางค์หาย": "chûai dûai khráp · grà-bpǎo dtaang hǎai",
      "หายที่ไหนครับ": "hǎai thîi-nǎi khráp",
      "น่าจะหายแถวตลาดครับ มีหนังสือเดินทางอยู่ข้างใน": "nâa jà hǎai thǎew dtà-làat khráp · mii nǎng-sǔe doen-thaang yùu khâang-nai",
      "เดี๋ยวออกใบแจ้งความให้ครับ": "dǐao àwk bai jɛ̂eng-khwaam hâi khráp",
      "เย็นนี้ว่างไหม ไปกินหมูกระทะกัน": "yen níi wâang mǎi · pai gin mǔu-grà-thá gan",
      "ว่างครับ กี่โมงดี": "wâang khráp · gì moong dee",
      "สักหกโมงเย็นนะ เดี๋ยวส่งโลเคชันให้": "sàk hòk moong yen ná · dǐao sòng loo-khee-chân hâi",
      "โอเค เดี๋ยวเจอกัน": "oo-khee · dǐao joer gan",
      "ครับ/ค่ะ": "khráp / khâ",
      "ครับ": "khráp",
      "ค่ะ": "khâ",
      "คะ": "khá",
      "ผมชื่อ...": "phǒm chûe ...",
      "ผมมาจาก...": "phǒm maa jàak ...",
      "ผมเป็น...": "phǒm pen ...",
      "ผมอายุ...ปี": "phǒm aa-yú ... bpii",
      "ลดหน่อยได้ไหม": "lót nòi dâi mǎi",
      "แพงไปนิดนะ": "phaeng pai nít ná",
      "ตอนนี้กี่โมง": "tawn níi gì moong",
      "นัดกี่โมง": "nát gì moong",
      "เปิดกี่โมง ปิดกี่โมง": "bpòet gì moong · bpìt gì moong",
      "พรุ่งนี้ว่างไหม": "phrûng-née wâang mǎi",
      "จะ / กำลัง / แล้ว / เคย / ยัง": "jà / gam-lang / láew / khoei / yang",
      "ไหม": "mǎi",
      "ไม่": "mâi",
      "สบายดีไหม": "sà-baai dee mǎi",
      "ไม่เป็นไร": "mâi pen rai",
      "ปีนี้": "bpii níi",
      "ปีที่แล้ว": "bpii thîi láew",
      "ปีหน้า": "bpii nâa",
      "ปีก่อน": "bpii gàwn",
      "พ.ศ.": "pháw-sǎw",
      "ค.ศ.": "kháw-sǎw",
      "ขอ...หน่อยครับ": "khǎw ... nòi khráp",
      "ไม่ใส่...": "mâi sài ...",
      "ขอเผ็ดน้อย / หวานน้อย": "khǎw phèt náwy / wǎan náwy",
      "...ได้ไหม": "... dâi mǎi",
      "ไป...ยังไง": "pai ... yang-ngai",
      "ไกลไหม ใช้เวลากี่นาที": "glai mǎi · chái wee-laa gì naa-thii",
      "ลงป้ายไหน": "long bpâai nǎi",
      "เปิดมิเตอร์นะครับ": "bpòet mí-dtôo ná khráp",
      "ช่วยด้วย": "chûai dûai",
      "...หาย": "... hǎai",
      "เรียกตำรวจ / รถพยาบาลให้หน่อย": "rîak dtam-rùat / rót phá-yaa-baan hâi nòi",
      "ฉันไม่สบาย ต้องไปโรงพยาบาล": "chǎn mâi sà-baai · tâwng pai roong-phá-yaa-baan",
      "ฉันกำลังเรียนภาษาไทยอยู่": "chǎn gam-lang rian phaa-sǎa thai yùu",
      "เมื่อวานไปตลาดมา": "mûea-waan pai dtà-làat maa",
      "พรุ่งนี้จะไปทำงาน": "phrûng-née jà pai tham-ngaan",
      "คุณเคยไปเชียงใหม่ไหม": "khun khoei pai chiang-mài mǎi",
      "วันนี้ร้อนมาก แต่ฉันยังไปวิ่ง": "wan níi ráawn mâak · tàe chǎn yang pai wîng",
      "ฉันไม่ไป เพราะไม่สบาย": "chǎn mâi pai · phráw mâi sà-baai",
      "ถ้าฝนตก ฉันจะอยู่บ้าน": "thâa fǒn tòk · chǎn jà yùu bâan",
      "ไปกินข้าวกันไหม": "pai gin khâao gan mǎi",
      "คิดถึงนะ": "khít-thʉ̌ng ná",
      "เป็นห่วงนะ": "pen hùang ná",
      "รักนะ": "rák ná",
      "นะ": "ná",
      "สิ": "sì",
      "ป่ะ": "bpà",
      "เนอะ": "nóe",
      "อ่ะ": "à",
      "จ้า": "jâa",
      "หรือเปล่า": "rʉ̌ʉ plàao",
      "คน": "khon",
      "ตัว": "tua",
      "อัน": "an",
      "ใบ": "bai",
      "คัน": "khan",
      "ที่": "thîi",
      "ชิ้น": "chín",
      "แก้ว": "gâew",
      "จาน": "jaan",
      "ขวด": "khùat",
      "มื้อ": "mʉ́e",
      "ครั้ง": "khráng",
      "ไม่ได้": "mâi dâi",
      "ของเยอะ": "khǎwng yóe",
      "หนังสือหนึ่งเล่ม": "nǎng-sǔe nùeng lêm",
      "มาก": "mâak",
      "ไป": "pai",
      "มา": "maa",
      "อยู่": "yùu",
      "เป็น": "pen",
      "นี้": "níi",
      "นั้น": "nán",
      "พี่": "phîi",
      "น้อง": "náawng",
      "ก จ ฎ ฏ ด ต บ ป อ": "g · j · d · t · d · t · b · p · o",
      "ข ฉ ฐ ฒ ณ ผ ฝ ศ ษ ส ห": "kh · ch · th · th · n · ph · f · s · s · s · h",
      "ค ฆ ง ช ซ ฌ ญ ฑ ท ธ น พ ฟ ภ ม ย ร ล ว ฬ ฮ ฅ ฃ": "kh · kh · ng · ch · s · ch · y · th · th · th · n · ph · f · ph · m · y · r · l · w · l · h · kh · kh",
      "ขอ...หน่อย": "khǎw ... nòi",
      "ช่วย...หน่อย": "chûai ... nòi",
      "ไม่ต้อง...": "mâi tâwng ...",
      "ขอโทษที่...": "khǎw-thôot thîi ...",
      "อยู่ที่ไหน": "yùu thîi-nǎi",
      "เท่าไหร่": "thâo-rài",
      "ลดได้ไหม": "lót dâi mǎi",
      "จ่ายบัตรได้ไหม": "jàai bàt dâi mǎi",
      "ขอใบเสร็จ": "khǎw bai-sèt",
      "เช็กบิล": "chék bin",
      "ห่อกลับบ้าน": "hàw glàp bâan",
      "ไม่เผ็ด / เผ็ดน้อย": "mâi phèt / phèt náwy",
      "แพ้อาหารทะเล": "phɛ́ɛ aa-hǎan thá-lee",
      "ขอน้ำเปล่า": "khǎw náam plàao",
      "ขอเมนู": "khǎw mee-nuu",
      "เปิดมิเตอร์": "bpòet mí-dtôo",
      "จอดตรงนี้": "jàawt trong níi",
      "ลงป้ายหน้า": "long bpâai nâa",
      "ใช้เวลากี่นาที": "chái wee-laa gì naa-thii",
      "ใกล้ไหม": "glâi mǎi",
      "ขอเช็กอิน": "khǎw chék-in",
      "มีห้องว่างไหม": "mii hâwng wâang mǎi",
      "พูดช้าๆ หน่อย": "phûut cháa-cháa nòi",
      "พูดอีกครั้ง": "phûut ìik khráng",
      "ไม่เข้าใจ": "mâi khâo-jai",
};

export function resolveCourseRom(th) {
  const text = String(th || '').trim();
  if (!text) return '';
  const dict = THAI_DICTIONARY[text];
  if (dict && dict.rom) return dict.rom;
  const sentence = sentenceByTh.get(text);
  if (sentence && sentence.rom) return sentence.rom;
  return COURSE_TEXT_FALLBACK[text] || '';
}
