import { THAI_WORKSHOP_DATA } from "../thai-data.js";

const THAI_DATA = THAI_WORKSHOP_DATA;
  const CHANGELOG_ENTRIES = Array.isArray(THAI_DATA.CHANGELOG_ENTRIES)
    ? THAI_DATA.CHANGELOG_ENTRIES
    : [];
  const CATEGORIES = Array.isArray(THAI_DATA.CATEGORIES)
    ? THAI_DATA.CATEGORIES
    : ["全部"];
  const CATEGORY_GROUPS =
    Array.isArray(THAI_DATA.CATEGORY_GROUPS) && THAI_DATA.CATEGORY_GROUPS.length
      ? THAI_DATA.CATEGORY_GROUPS
      : [{ name: "全部", categories: null }];
  const REFINED_CATEGORY_BY_TH = THAI_DATA.REFINED_CATEGORY_BY_TH || {};
  const SUBCATEGORY_BY_TH = THAI_DATA.SUBCATEGORY_BY_TH || {};
  const TONE_GUIDE = Array.isArray(THAI_DATA.TONE_GUIDE)
    ? THAI_DATA.TONE_GUIDE
    : [];
  const MASSAGE_VOCAB = Array.isArray(THAI_DATA.MASSAGE_VOCAB)
    ? THAI_DATA.MASSAGE_VOCAB
    : [];
  const BODY_PARTS_VOCAB = Array.isArray(THAI_DATA.BODY_PARTS_VOCAB)
    ? THAI_DATA.BODY_PARTS_VOCAB
    : [];
  const CONNECTOR_VOCAB = Array.isArray(THAI_DATA.CONNECTOR_VOCAB)
    ? THAI_DATA.CONNECTOR_VOCAB
    : [];
  const BASE_VOCAB_BY_CATEGORY = THAI_DATA.BASE_VOCAB_BY_CATEGORY || {};
  const EXTRA_VOCAB_BY_CATEGORY = THAI_DATA.EXTRA_VOCAB_BY_CATEGORY || {};
  const EXTRA_PRACTICAL_SENTENCES = Array.isArray(
    THAI_DATA.EXTRA_PRACTICAL_SENTENCES,
  )
    ? THAI_DATA.EXTRA_PRACTICAL_SENTENCES
    : [];
  const PRACTICAL_SENTENCES = Array.isArray(THAI_DATA.PRACTICAL_SENTENCES)
    ? THAI_DATA.PRACTICAL_SENTENCES
    : [];
  const SITUATIONAL_DIALOGUES = Array.isArray(THAI_DATA.SITUATIONAL_DIALOGUES)
    ? THAI_DATA.SITUATIONAL_DIALOGUES
    : [];
  const SLANG_ENTRIES = Array.isArray(THAI_DATA.SLANG_ENTRIES)
    ? THAI_DATA.SLANG_ENTRIES
    : [];
  const SONG_LYRICS = Array.isArray(THAI_DATA.SONG_LYRICS)
    ? THAI_DATA.SONG_LYRICS
    : [];
  const THAI_DICTIONARY = THAI_DATA.THAI_DICTIONARY || {};
  function getCardSubCategory(card) {
    if (!card) return "一般常用";
    const thTrim = String(card.th || "").trim();
    if (Object.prototype.hasOwnProperty.call(SUBCATEGORY_BY_TH, thTrim)) {
      return SUBCATEGORY_BY_TH[thTrim];
    }
    if (card.category === "數字時間") {
      const rank = getNumberSortRank(card);
      if (rank <= 10) return "1～10 基礎數字";
      if (rank <= 20) return "位數與大數字";
      return "日期與時間單位";
    }
    if (card.category === "情緒狀態") {
      const positiveOrEncourage = new Set([
        "ดีใจ",
        "สบายใจ",
        "ตื่นเต้น",
        "ผ่อนคลาย",
        "ประทับใจ",
        "โล่งใจ",
        "ภูมิใจ",
        "สู้ๆ นะ",
        "สู้ๆ",
        "มั่นใจ",
      ]);
      return positiveOrEncourage.has(thTrim)
        ? "正向與鼓勵"
        : "疲憊／壓力／情緒起伏";
    }
    return "一般常用";
  }

  function getNumberSortRank(card) {
    if (!card || card.category !== "數字時間") return 999;

    const num1To10Order = {
      หนึ่ง: 1,
      สอง: 2,
      สาม: 3,
      สี่: 4,
      ห้า: 5,
      หก: 6,
      เจ็ด: 7,
      แปด: 8,
      เก้า: 9,
      สิบ: 10,
    };

    const thTrim = String(card.th || "").trim();
    if (Object.prototype.hasOwnProperty.call(num1To10Order, thTrim)) {
      return num1To10Order[thTrim];
    }

    const scaleNumberOrder = {
      ยี่สิบ: 11,
      ร้อย: 12,
      พัน: 13,
      หมื่น: 14,
      แสน: 15,
      ล้าน: 16,
      ศูนย์: 17,
    };
    if (Object.prototype.hasOwnProperty.call(scaleNumberOrder, thTrim)) {
      return scaleNumberOrder[thTrim];
    }

    const cnTrim = String(card.cn || "").trim();
    if (/^(一|二|兩|三|四|五|六|七|八|九|十|百|千|萬|億|零|第)/.test(cnTrim)) {
      return 20;
    }

    return 100;
  }
  /**
   * 計算相關屬性單字卡的群組與程度排序權重（例如：辣／少辣／不要辣、甜／少甜／不甜、冰水／冷水／熱水等）。
   * 群組編號依學習情境與屬性關聯重新編排，確保同屬性詞彙連續聚集、程度由淺到深或由常見到延伸排序。
   */
  function getAttributeSortKey(card) {
    if (!card) {
      return { groupRank: 999, itemRank: 999 };
    }

    const thTrim = String(card.th || "").trim();
    const cnTrim = String(card.cn || "").trim();
    const combined = `${thTrim} ${cnTrim}`;

    // 1. 辣度與重口味群組：不辣 -> 少辣／微辣 -> 辣一點點 -> 辣 -> 重口味／濃郁
    const spicyOrder = {
      ไม่เผ็ด: 1,
      เผ็ดน้อย: 2,
      เผ็ดนิดหน่อย: 3,
      เผ็ด: 4,
      รสจัด: 5,
    };
    if (Object.prototype.hasOwnProperty.call(spicyOrder, thTrim)) {
      return { groupRank: 10, itemRank: spicyOrder[thTrim] };
    }

    // 2. 甜度群組：不甜／無糖 -> 少甜／微甜 -> 甜一點點 -> 甜
    const sweetOrder = {
      ไม่หวาน: 1,
      หวานน้อย: 2,
      หวานนิดหน่อย: 3,
      หวาน: 4,
    };
    if (Object.prototype.hasOwnProperty.call(sweetOrder, thTrim)) {
      return { groupRank: 20, itemRank: sweetOrder[thTrim] };
    }

    // 3. 鹹度／清淡度群組：太清淡 -> 太鹹
    const saltyOrder = {
      จืดไป: 1,
      เค็มไป: 2,
    };
    if (Object.prototype.hasOwnProperty.call(saltyOrder, thTrim)) {
      return { groupRank: 30, itemRank: saltyOrder[thTrim] };
    }

    // 4. 忌口／不加配料群組：不加香菜 -> 不加青菜 -> 不要加肉 -> 不加內臟 -> 不加大蒜
    const noIngredientOrder = {
      ไม่ใส่ผักชี: 1,
      ไม่ใส่ผัก: 2,
      ไม่ใส่เนื้อสัตว์: 3,
      ไม่ใส่เครื่องใน: 4,
      ไม่ใส่กระเทียม: 5,
    };
    if (Object.prototype.hasOwnProperty.call(noIngredientOrder, thTrim)) {
      return { groupRank: 40, itemRank: noIngredientOrder[thTrim] };
    }

    // 5. 蛋類料理群組：蛋 -> 荷包蛋 -> 泰式煎蛋 -> 水煮蛋 -> 半熟蛋 -> 溏心蛋 -> 炒蛋 -> 滷蛋 -> 鹹蛋 -> 皮蛋
    const eggOrder = {
      ไข่: 1,
      ไข่ดาว: 2,
      ไข่เจียว: 3,
      ไข่ต้ม: 4,
      ไข่ลวก: 5,
      ไข่ยางมะตูม: 6,
      ไข่คน: 7,
      ไข่พะโล้: 8,
      ไข่เค็ม: 9,
      ไข่เยี่ยวม้า: 10,
    };
    if (Object.prototype.hasOwnProperty.call(eggOrder, thTrim)) {
      return { groupRank: 50, itemRank: eggOrder[thTrim] };
    }

    // 6. 肉類與海鮮群組：雞肉 -> 豬肉 -> 脆皮豬肉 -> 牛肉 -> 蝦
    const meatOrder = {
      ไก่: 1,
      หมู: 2,
      หมูกรอบ: 3,
      เนื้อ: 4,
      กุ้ง: 5,
    };
    if (Object.prototype.hasOwnProperty.call(meatOrder, thTrim)) {
      return { groupRank: 60, itemRank: meatOrder[thTrim] };
    }

    // 7. 麵條種類群組：細河粉 -> 寬河粉 -> 細米粉 -> 黃麵 -> 冬粉
    const noodleOrder = {
      เส้นเล็ก: 1,
      เส้นใหญ่: 2,
      เส้นหมี่: 3,
      บะหมี่: 4,
      วุ้นเส้น: 5,
    };
    if (Object.prototype.hasOwnProperty.call(noodleOrder, thTrim)) {
      return { groupRank: 70, itemRank: noodleOrder[thTrim] };
    }

    // 8. 單點飯類與湯麵群組：打拋豬肉飯 -> 打拋雞肉飯 -> 海南雞飯 -> 脆皮豬肉飯 -> 叉燒飯 -> 豬腳飯 -> 蝦仁炒飯 -> 冬蔭功湯 -> 瀑布湯麵 -> 醬油炒河粉
    const riceDishOrder = {
      ข้าวกะเพราหมูสับ: 1,
      ข้าวกะเพราไก่: 2,
      ข้าวมันไก่: 3,
      ข้าวหมูกรอบ: 4,
      ข้าวหมูแดง: 5,
      ข้าวขาหมู: 6,
      ข้าวผัดกุ้ง: 7,
      ต้มยำกุ้ง: 8,
      ก๋วยเตี๋ยวน้ำตก: 9,
      ผัดซีอิ๊ว: 10,
    };
    if (Object.prototype.hasOwnProperty.call(riceDishOrder, thTrim)) {
      return { groupRank: 80, itemRank: riceDishOrder[thTrim] };
    }

    // 9. 街頭小吃與烤串群組
    const snackOrder = {
      ไก่ปิ้ง: 1,
      หมูปิ้ง: 2,
      ลูกชิ้นปิ้ง: 3,
      หมูสะเต๊ะ: 4,
      ส้มตำ: 5,
      ผัดไทย: 6,
      ข้าวเหนียวมะม่วง: 7,
      โรตี: 8,
      กล้วยปิ้ง: 9,
      ข้าวเกรียบปากหม้อ: 10,
      ทอดมัน: 11,
      ปอเปี๊ยะทอด: 12,
    };
    if (Object.prototype.hasOwnProperty.call(snackOrder, thTrim)) {
      return { groupRank: 90, itemRank: snackOrder[thTrim] };
    }

    // 10. 常見水果群組
    const fruitOrder = {
      มะม่วง: 1,
      แตงโม: 2,
      สับปะรด: 3,
      มะพร้าว: 4,
      กล้วย: 5,
      ทุเรียน: 6,
    };
    if (Object.prototype.hasOwnProperty.call(fruitOrder, thTrim)) {
      return { groupRank: 100, itemRank: fruitOrder[thTrim] };
    }

    // 11. 水與溫度／冰塊群組：白開水 -> 冰水／冷水 -> 熱水 -> 冰塊
    const waterTempOrder = {
      น้ำเปล่า: 1,
      น้ำเย็น: 2,
      น้ำร้อน: 3,
      น้ำแข็ง: 4,
    };
    if (Object.prototype.hasOwnProperty.call(waterTempOrder, thTrim)) {
      return { groupRank: 110, itemRank: waterTempOrder[thTrim] };
    }

    // 12. 茶類飲品群組
    const teaOrder = {
      ชาไทย: 1,
      ชานม: 2,
      ชานมไข่มุก: 3,
      ชาเขียว: 4,
      ชามะนาว: 5,
      ชาดำเย็น: 6,
    };
    if (Object.prototype.hasOwnProperty.call(teaOrder, thTrim)) {
      return { groupRank: 120, itemRank: teaOrder[thTrim] };
    }

    // 13. 咖啡飲品群組
    const coffeeOrder = {
      กาแฟร้อน: 1,
      กาแฟเย็น: 2,
      อเมริกาโน่: 3,
      ลาเต้: 4,
      คาปูชิโน่: 5,
    };
    if (Object.prototype.hasOwnProperty.call(coffeeOrder, thTrim)) {
      return { groupRank: 130, itemRank: coffeeOrder[thTrim] };
    }

    // 14. 氣泡與酒精飲品群組
    const sodaBeerOrder = {
      น้ำอัดลม: 1,
      น้ำโซดา: 2,
      เบียร์: 3,
    };
    if (Object.prototype.hasOwnProperty.call(sodaBeerOrder, thTrim)) {
      return { groupRank: 140, itemRank: sodaBeerOrder[thTrim] };
    }

    // 15. 果汁與果昔冰沙群組
    const juiceOrder = {
      น้ำผลไม้: 1,
      น้ำมะพร้าว: 2,
      น้ำมะม่วง: 3,
      น้ำส้ม: 4,
      น้ำสับปะรด: 5,
      น้ำแตงโม: 6,
      น้ำมะนาว: 7,
      น้ำปั่น: 8,
    };
    if (Object.prototype.hasOwnProperty.call(juiceOrder, thTrim)) {
      return { groupRank: 150, itemRank: juiceOrder[thTrim] };
    }

    // 16. 奶類飲品群組
    const milkOrder = {
      นมสด: 1,
      นมถั่วเหลือง: 2,
    };
    if (Object.prototype.hasOwnProperty.call(milkOrder, thTrim)) {
      return { groupRank: 160, itemRank: milkOrder[thTrim] };
    }

    // 17. 餐具與用餐物品群組
    const tablewareOrder = {
      ช้อน: 1,
      ส้อม: 2,
      ตะเกียบ: 3,
      หลอด: 4,
      ชาม: 5,
      จาน: 6,
      ขอทิชชู่หน่อย: 7,
    };
    if (Object.prototype.hasOwnProperty.call(tablewareOrder, thTrim)) {
      return { groupRank: 170, itemRank: tablewareOrder[thTrim] };
    }

    // 18. 方向與路線指示群組：直走 -> 左轉 -> 右轉 -> 這裡 -> 哪裡
    const directionOrder = {
      ตรงไป: 1,
      เลี้ยวซ้าย: 2,
      เลี้ยวขวา: 3,
      ตรงนี้: 4,
      ไปไหน: 5,
    };
    if (Object.prototype.hasOwnProperty.call(directionOrder, thTrim)) {
      return { groupRank: 180, itemRank: directionOrder[thTrim] };
    }

    // 19. 出入口與站點／路況群組
    const transitOrder = {
      สถานี: 1,
      ทางเข้า: 2,
      ทางออก: 3,
      แผนที่: 4,
      รอบรถ: 5,
      รถติดมาก: 6,
      เปิดมิเตอร์: 7,
      จอดตรงนี้: 8,
      จอดหน้านี้ได้ไหม: 9,
      ลงตรงไหน: 10,
      ถึงหรือยัง: 11,
      ถึงหรือยังครับ: 12,
      มีที่จอดรถไหม: 13,
    };
    if (Object.prototype.hasOwnProperty.call(transitOrder, thTrim)) {
      return { groupRank: 190, itemRank: transitOrder[thTrim] };
    }

    // 20. 價格與議價程度群組
    const priceOrder = {
      เท่าไหร่: 1,
      ถูกมาก: 2,
      ลดได้เท่าไหร่: 3,
      ลดได้ไหม: 4,
      ลดราคา: 5,
      ราคาพิเศษ: 6,
      แพงไป: 7,
    };
    if (Object.prototype.hasOwnProperty.call(priceOrder, thTrim)) {
      return { groupRank: 200, itemRank: priceOrder[thTrim] };
    }

    // 21. 付款／收據／裝袋群組
    const paymentOrder = {
      เงินสด: 1,
      รับบัตร: 2,
      ใบเสร็จ: 3,
      ใส่ถุง: 4,
      แยกถุงได้ไหม: 5,
      เช็กบิล: 6,
    };
    if (Object.prototype.hasOwnProperty.call(paymentOrder, thTrim)) {
      return { groupRank: 210, itemRank: paymentOrder[thTrim] };
    }

    // 22. 尺寸／款式／試穿看貨群組
    const shoppingCheckOrder = {
      ดูเฉยๆ: 1,
      มีของไหม: 2,
      ของใหม่ไหม: 3,
      มีไซส์ใหญ่ไหม: 4,
      สีอื่น: 5,
      ลองใส่: 6,
      เปลี่ยนได้ไหม: 7,
    };
    if (Object.prototype.hasOwnProperty.call(shoppingCheckOrder, thTrim)) {
      return { groupRank: 220, itemRank: shoppingCheckOrder[thTrim] };
    }

    // 23. 快慢與多寡對比群組：快 -> 慢 -> 很多 -> 很少
    const contrastOrder = {
      เร็ว: 1,
      ช้า: 2,
      เยอะมาก: 3,
      น้อยมาก: 4,
    };
    if (Object.prototype.hasOwnProperty.call(contrastOrder, thTrim)) {
      return { groupRank: 230, itemRank: contrastOrder[thTrim] };
    }

    // 24. 按摩力道與痠痛程度群組：輕一點 -> 力道／手勁 -> 重一點 -> 痛 -> 非常痠 -> 太大力
    const massageForceOrder = {
      เบาๆ: 1,
      น้ำหนักมือ: 2,
      หนักหน่อย: 3,
      เจ็บ: 4,
      เมื่อยมาก: 5,
      แรงไป: 6,
    };
    if (Object.prototype.hasOwnProperty.call(massageForceOrder, thTrim)) {
      return { groupRank: 240, itemRank: massageForceOrder[thTrim] };
    }

    // 25. 按摩類型群組：泰式按摩 -> 精油按摩 -> 腳底按摩 -> 肩頸按摩 -> 指壓按穴 -> 草藥熱敷
    const massageTypeOrder = {
      นวดไทย: 1,
      นวดน้ำมัน: 2,
      นวดเท้า: 3,
      นวดบ่าไหล่: 4,
      กดจุด: 5,
      ประคบสมุนไพร: 6,
    };
    if (Object.prototype.hasOwnProperty.call(massageTypeOrder, thTrim)) {
      return { groupRank: 250, itemRank: massageTypeOrder[thTrim] };
    }

    // 26. 身體部位群組：笑容／眼神／笑聲／五官 -> 頭頸肩背腰 -> 手腳與心
    const bodyPartOrder = {
      รอยยิ้ม: 1,
      ตา: 2,
      สายตา: 3,
      เสียงหัวเราะ: 4,
      แก้ม: 5,
      ปาก: 6,
      ผม: 7,
      หัว: 8,
      คอ: 9,
      บ่า: 10,
      ไหล่: 11,
      หลัง: 12,
      เอว: 13,
      มือ: 14,
      ขา: 15,
      เท้า: 16,
      หัวใจ: 17,
    };
    if (Object.prototype.hasOwnProperty.call(bodyPartOrder, thTrim)) {
      return { groupRank: 260, itemRank: bodyPartOrder[thTrim] };
    }

    // 27. 連接詞群組：並列遞進 -> 轉折對比 -> 因果推論 -> 條件假設 -> 時間與選擇
    const connectorOrder = {
      และ: 1,
      แล้วก็: 2,
      นอกจากนี้: 3,
      แถมยัง: 4,
      "ทั้ง...และ...": 5,
      แต่: 6,
      แต่ว่า: 7,
      ถึงแม้ว่า: 8,
      อย่างไรก็ตาม: 9,
      กลับกัน: 10,
      เพราะ: 11,
      เพราะว่า: 12,
      เลย: 13,
      ดังนั้น: 14,
      ทำให้: 15,
      ถ้า: 16,
      ถ้าหากว่า: 17,
      ไม่งั้น: 18,
      เผื่อว่า: 19,
      ก่อนที่จะ: 20,
      หลังจากที่: 21,
      ระหว่างที่: 22,
      หรือว่า: 23,
    };
    if (Object.prototype.hasOwnProperty.call(connectorOrder, thTrim)) {
      return { groupRank: 270, itemRank: connectorOrder[thTrim] };
    }

    // 28. 常用否定（ไม่...）群組
    const negativeOrder = {
      ไม่เอา: 1,
      ไม่มี: 2,
      ไม่ใช่: 3,
      ไม่ได้: 4,
      ไม่ต้อง: 5,
      ไม่เป็นไร: 6,
      ไม่เป็นไรเลย: 7,
      ไม่รู้: 8,
      ไม่เข้าใจ: 9,
      ไม่แน่ใจ: 10,
      ไม่สะดวก: 11,
      ไม่ว่าง: 12,
      ไม่ยุ่ง: 13,
      ไม่ทัน: 14,
      ไม่ลืม: 15,
      ไม่จริง: 16,
      ไม่ชอบ: 17,
      ไม่พอ: 18,
      ไม่แพง: 19,
      ไม่ไกล: 20,
      ไม่ดี: 21,
      ไม่อร่อย: 22,
      ไม่ไหว: 23,
      ไม่กล้า: 24,
      ไม่หิว: 25,
      ไม่ง่วง: 26,
      ไม่เหนื่อย: 27,
      ไม่เหมือนเดิม: 28,
    };
    if (Object.prototype.hasOwnProperty.call(negativeOrder, thTrim)) {
      return { groupRank: 280, itemRank: negativeOrder[thTrim] };
    }

    // 29. 通用字面屬性兜底（例如含「少／微／不／多／大／小／熱／冰」的延伸詞）
    if (combined.includes("不") || combined.includes("無")) {
      return { groupRank: 300, itemRank: 1 };
    }
    if (
      combined.includes("少") ||
      combined.includes("微") ||
      combined.includes("一點")
    ) {
      return { groupRank: 300, itemRank: 2 };
    }
    if (
      combined.includes("辣") ||
      combined.includes("甜") ||
      combined.includes("鹹") ||
      combined.includes("酸")
    ) {
      return { groupRank: 300, itemRank: 3 };
    }

    return { groupRank: 900, itemRank: 999 };
  }
  function normalizeMeaningKey(meaning) {
    return String(meaning || "")
      .replace(/（日常延伸）/g, "")
      .trim()
      .toLowerCase();
  }
  const EXTENDED_VOCAB_SEEDS = Array.isArray(window.EXTENDED_VOCAB_SEEDS)
    ? window.EXTENDED_VOCAB_SEEDS
    : [];
  /**
   * 整合各分類單字卡並去除重複泰文／羅馬拼音＋中文組合。
   */
  /**
   * 以泰文單字產生穩定、可重現的卡片 ID（cyrb53，64-bit）。
   * 分類或陣列順序改變時，收藏不會再錯位。
   */
  function stableVocabId(th) {
    let h1 = 0xdeadbeef;
    let h2 = 0x41c6ce57;
    for (let i = 0; i < th.length; i += 1) {
      const ch = th.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 =
      Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
      Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 =
      Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
      Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36);
  }

  function buildAllVocabCards() {
    const cards = [];
    const seenTh = new Set();
    const seenRomCn = new Set();
    let idCounter = 1;
    const targetCats = CATEGORIES.filter((c) => c !== "全部");

    const addUniqueCandidate = (cat, seed) => {
      if (!seed || !seed.th) return;
      const cleanTh = String(seed.th).trim();
      const cleanRom = String(seed.rom || "").trim();
      const cleanCn = normalizeMeaningKey(seed.cn);

      if (!cleanTh || seenTh.has(cleanTh)) return;

      const romCnKey = `${cleanRom.toLowerCase()}||${cleanCn}`;
      if (cleanRom && cleanCn && seenRomCn.has(romCnKey)) return;

      seenTh.add(cleanTh);
      if (cleanRom && cleanCn) {
        seenRomCn.add(romCnKey);
      }

      const refinedCategory = REFINED_CATEGORY_BY_TH[cleanTh] || cat;
      const order = idCounter++;

      const cardObj = {
        id: `vocab-${stableVocabId(cleanTh)}`,
        legacyId: `vocab-${order}`,
        order,
        category: refinedCategory,
        subCategory: "一般常用",
        th: cleanTh,
        rom: cleanRom,
        cn: cleanCn,
        exTh: String(seed.exTh || cleanTh).trim(),
        exRom: String(seed.exRom || cleanRom).trim(),
        exCn: String(seed.exCn || cleanCn).trim(),
      };
      cardObj.subCategory = getCardSubCategory(cardObj);

      cards.push(cardObj);
    };

    for (const cat of targetCats) {
      const baseList = BASE_VOCAB_BY_CATEGORY[cat] || [];
      for (const seed of baseList) {
        addUniqueCandidate(cat, seed);
      }
    }

    for (const extSeed of EXTENDED_VOCAB_SEEDS) {
      const cat = targetCats.includes(extSeed.cat)
        ? extSeed.cat
        : targetCats[0];
      addUniqueCandidate(cat, extSeed);
    }

    const numberCards = [];
    const otherCards = [];
    for (const card of cards) {
      if (card.category === "數字時間") {
        numberCards.push(card);
      } else {
        otherCards.push(card);
      }
    }

    numberCards.sort((a, b) => {
      const rankDiff = getNumberSortRank(a) - getNumberSortRank(b);
      if (rankDiff !== 0) return rankDiff;
      return a.order - b.order;
    });

    const merged = [...numberCards, ...otherCards];
    merged.sort((a, b) => {
      if (a.category === "數字時間" && b.category === "數字時間") {
        const rankDiff = getNumberSortRank(a) - getNumberSortRank(b);
        if (rankDiff !== 0) return rankDiff;
        return a.order - b.order;
      }

      const attrA = getAttributeSortKey(a);
      const attrB = getAttributeSortKey(b);
      if (attrA.groupRank !== attrB.groupRank) {
        return attrA.groupRank - attrB.groupRank;
      }
      if (attrA.itemRank !== attrB.itemRank) {
        return attrA.itemRank - attrB.itemRank;
      }

      const catA = targetCats.indexOf(a.category);
      const catB = targetCats.indexOf(b.category);
      if (catA !== catB) return catA - catB;

      return a.order - b.order;
    });

    return merged;
  }
  const FORMAL_TH = new Set([
    "ขอความกรุณา",
    "ยินดีรับใช้",
    "ไม่ทราบว่า",
    "รบกวนหน่อย",
    "ขอตัวก่อน",
    "ต้องการ",
    "สามารถ",
    "เนื่องจาก",
    "อย่างไรก็ตาม",
    "ทั้งนี้",
    "อนึ่ง",
    "ท่าน",
  ]);
  const VOCAB_CARDS = buildAllVocabCards();

  // 預先計算各主分類單字數量與各分類底下的子分類分佈，避免每次 renderCategoryBar / renderSubCategoryBar 重複全量 filter
  const CATEGORY_COUNTS = new Map();
  const VOCAB_BY_CATEGORY = new Map();
  for (const card of VOCAB_CARDS) {
    CATEGORY_COUNTS.set(
      card.category,
      (CATEGORY_COUNTS.get(card.category) || 0) + 1,
    );
    let list = VOCAB_BY_CATEGORY.get(card.category);
    if (!list) {
      list = [];
      VOCAB_BY_CATEGORY.set(card.category, list);
    }
    list.push(card);
  }
export {
  THAI_DATA,
  CHANGELOG_ENTRIES,
  CATEGORIES,
  CATEGORY_GROUPS,
  REFINED_CATEGORY_BY_TH,
  SUBCATEGORY_BY_TH,
  TONE_GUIDE,
  MASSAGE_VOCAB,
  BODY_PARTS_VOCAB,
  CONNECTOR_VOCAB,
  BASE_VOCAB_BY_CATEGORY,
  EXTRA_VOCAB_BY_CATEGORY,
  EXTRA_PRACTICAL_SENTENCES,
  PRACTICAL_SENTENCES,
  SITUATIONAL_DIALOGUES,
  SLANG_ENTRIES,
  SONG_LYRICS,
  THAI_DICTIONARY,
  VOCAB_CARDS,
  CATEGORY_COUNTS,
  VOCAB_BY_CATEGORY,
  FORMAL_TH,
  getCardSubCategory,
  getNumberSortRank,
  getAttributeSortKey,
};
