import { state, els, escapeHtml, escapeAttr } from "./dom.js";
import { enhanceRenderedControls } from "./controls.js";
  const SELF_INTRO_COUNTRIES = [
    { th: "ไต้หวัน", cn: "台灣", rom: "tâi-wǎn", nat: "ไต้หวัน", natRom: "tâi-wǎn" },
    { th: "จีน", cn: "中國", rom: "jiin", nat: "จีน", natRom: "jiin" },
    { th: "ฮ่องกง", cn: "香港", rom: "hâwng-gong", nat: "ฮ่องกง", natRom: "hâwng-gong" },
    { th: "ญี่ปุ่น", cn: "日本", rom: "yîi-bpùn", nat: "ญี่ปุ่น", natRom: "yîi-bpùn" },
    { th: "เกาหลีใต้", cn: "韓國", rom: "gao-lǐi dtâi", nat: "เกาหลี", natRom: "gao-lǐi" },
    { th: "สิงคโปร์", cn: "新加坡", rom: "sǐng-gà-bpoo", nat: "สิงคโปร์", natRom: "sǐng-gà-bpoo" },
    { th: "มาเลเซีย", cn: "馬來西亞", rom: "maa-lee-siia", nat: "มาเลเซีย", natRom: "maa-lee-siia" },
    { th: "ไทย", cn: "泰國", rom: "thai", nat: "ไทย", natRom: "thai" },
    { th: "อเมริกา", cn: "美國", rom: "à-mee-rí-gaa", nat: "อเมริกัน", natRom: "à-mee-rí-gan" },
    { th: "ออสเตรเลีย", cn: "澳洲", rom: "àawt-dtreh-liia", nat: "ออสเตรเลีย", natRom: "àawt-dtreh-liia" },
    { th: "อังกฤษ", cn: "英國", rom: "ang-grìt", nat: "อังกฤษ", natRom: "ang-grìt" },
  ];

  const SELF_INTRO_HOBBIES = [
    { th: "ดูหนัง", cn: "看電影", rom: "duu nǎng" },
    { th: "ฟังเพลง", cn: "聽音樂", rom: "fang phleeng" },
    { th: "อ่านหนังสือ", cn: "看書", rom: "àan nǎng-sǔe" },
    { th: "เล่นกีฬา", cn: "運動", rom: "lên gii-laa" },
    { th: "ทำอาหาร", cn: "做菜", rom: "tham aa-hǎan" },
    { th: "เที่ยว", cn: "旅遊", rom: "thîao" },
    { th: "เล่นเกม", cn: "玩遊戲", rom: "lên geem" },
    { th: "ถ่ายรูป", cn: "拍照", rom: "thàai rûup" },
  ];

  const SELF_INTRO_FOODS = [
    { th: "ผัดไทย", cn: "泰式炒河粉", rom: "phàt-thai" },
    { th: "ต้มยำกุ้ง", cn: "冬蔭功", rom: "dtôm-yam gûng" },
    { th: "ข้าวผัด", cn: "炒飯", rom: "khâao phàt" },
    { th: "ส้มตำ", cn: "青木瓜沙拉", rom: "sôm-dtam" },
    { th: "ชาเย็น", cn: "泰式奶茶", rom: "chaa yen" },
    { th: "หมูกระทะ", cn: "泰式烤肉", rom: "mǔu-grà-thá" },
    { th: "ก๋วยเตี๋ยว", cn: "粿條", rom: "gǔai-dtǐao" },
    { th: "ข้าวมันไก่", cn: "海南雞飯", rom: "khâao man gài" },
  ];
  function populateSelfIntroSelects() {
    const fill = (select, items) => {
      if (!select) return;
      select.innerHTML = items
        .map(
          (item, index) =>
            `<option value="${index}">${escapeHtml(item.cn)} / ${escapeHtml(item.th)}</option>`,
        )
        .join("");
    };
    fill(els.selfIntroCountry, SELF_INTRO_COUNTRIES);
    fill(els.selfIntroHobby, SELF_INTRO_HOBBIES);
    fill(els.selfIntroFood, SELF_INTRO_FOODS);
  }

  function generateSelfIntro() {
    if (!els.selfIntroOutput) return;
    const name = (els.selfIntroName?.value || "").trim() || "มิน";
    const country =
      SELF_INTRO_COUNTRIES[Number(els.selfIntroCountry?.value) || 0] ||
      SELF_INTRO_COUNTRIES[0];
    const hobby =
      SELF_INTRO_HOBBIES[Number(els.selfIntroHobby?.value) || 0] ||
      SELF_INTRO_HOBBIES[0];
    const food =
      SELF_INTRO_FOODS[Number(els.selfIntroFood?.value) || 0] ||
      SELF_INTRO_FOODS[0];
    const female = state.speakerGender === "female";
    const pronoun = female ? "ฉัน" : "ผม";
    const pronounRom = female ? "chǎn" : "phǒm";
    const particle = female ? "ค่ะ" : "ครับ";
    const particleRom = female ? "khâ" : "khráp";
    const lines = [
      {
        th: `สวัสดี${particle} ${pronoun}ชื่อ${name}`,
        rom: `sà-wàt-dee ${particleRom} · ${pronounRom} chûe ${name}`,
        cn: `你好，我叫${name}。`,
      },
      {
        th: `${pronoun}มาจาก${country.th}`,
        rom: `${pronounRom} maa jàak ${country.rom}`,
        cn: `我來自${country.cn}。`,
      },
      {
        th: `${pronoun}เป็นคน${country.nat}`,
        rom: `${pronounRom} pen khon ${country.natRom}`,
        cn: `我是${country.cn}人。`,
      },
      {
        th: `${pronoun}ชอบ${hobby.th}`,
        rom: `${pronounRom} châwp ${hobby.rom}`,
        cn: `我喜歡${hobby.cn}。`,
      },
      {
        th: `${pronoun}ชอบกิน${food.th}`,
        rom: `${pronounRom} châwp gin ${food.rom}`,
        cn: `我喜歡吃${food.cn}。`,
      },
      {
        th: `ยินดีที่ได้รู้จัก${particle}`,
        rom: `yin-dee thîi dâi rúu-jàk ${particleRom}`,
        cn: "很高興認識你。",
      },
    ];
    els.selfIntroOutput.innerHTML = lines
      .map(
        (line) => `
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3">
            <div class="flex items-start justify-between gap-2">
              <div lang="th" class="text-base font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(line.th)}</div>
              <button type="button" data-speak="${escapeAttr(line.th)}" class="speak-btn shrink-0 w-7 h-7 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 flex items-center justify-center text-xs transition cursor-pointer" title="朗讀">🔊</button>
            </div>
            <div class="text-[11px] font-mono text-teal-600/90 dark:text-teal-300/90 mt-1">${escapeHtml(line.rom)}</div>
            <div class="cn-text text-xs text-slate-600 dark:text-slate-300 mt-1">${escapeHtml(line.cn)}</div>
          </div>
        `,
      )
      .join("");
    enhanceRenderedControls();
  }
export { populateSelfIntroSelects, generateSelfIntro };
