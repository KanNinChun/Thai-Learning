// Colloquial appendix data as structured sections -> blocks. No runtime Markdown parsing.
export const COLLOQUIAL_RESOURCE_SECTIONS = [
    {
        "heading":  "口語資源",
        "blocks":  [
                       {
                           "type":  "blockquote",
                           "text":  "最後更新：2026-12-01 一份以「泰國人日常真的會這樣說」為核心的情境式學習資源。內容補足 `course.html` 的教科書基礎，專注街頭、聊天、議價、辦公室、交友軟體與家族群組的真實語感。 本文件由 `course.html` 的「口語實戰資源」附錄讀取並渲染；與主程式重複的表格列會標示「主程式已收錄」，不會重複寫入主程式資料層。若要把個別項目升級成正式單字卡或句型，請依 `AGENTS.md` 的資料模組與 `THAI_DICTIONARY` 覆蓋規則處理。"
                       }
                   ]
    },
    {
        "heading":  "1. 怎麼使用這份文件",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "每一則都包含："
                       },
                       {
                           "type":  "ul",
                           "items":  [
                                         "**Thai**：泰文原文。",
                                         "**Romanization**：拼音，並以聲調符號標示調型（見下節）。",
                                         "**Literal**：字面直譯，幫你看懂泰國人的思考方式。",
                                         "**Natural English**：母語者實際的英文對應，不是逐字翻譯。",
                                         "**Context**：什麼場合、對誰說、會不會失禮。"
                                     ]
                       },
                       {
                           "type":  "p",
                           "text":  "標記說明："
                       },
                       {
                           "type":  "ul",
                           "items":  [
                                         "⚠️ = 教科書常見、但本地人日常很少這樣說（詳見第 19 節）。",
                                         "🔥 = 粗俗／可能冒犯，只對非常熟的朋友用。",
                                         "💬 = 聊天打字（口語拼寫、縮寫）。",
                                         "🏮 = 華語圈較少見、但泰國很日常的表達。"
                                     ]
                       }
                   ]
    },
    {
        "heading":  "2. 發音、拼音與聲調圖例",
        "blocks":  [
                       {
                           "type":  "h3",
                           "text":  "2.1 聲調符號"
                       },
                       {
                           "type":  "p",
                           "text":  "泰文有五個聲調。本文件在拼音上用符號標示："
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "調型",
                                          "符號範例",
                                          "聽感",
                                          "例字"
                                      ],
                           "rows":  [
                                        [
                                            "中調 (mid)",
                                            "`a`",
                                            "平穩",
                                            "มา `maa`（來）"
                                        ],
                                        [
                                            "低調 (low)",
                                            "`à`",
                                            "低沉、平",
                                            "ไม่ `mâi`→注意：這其實是下墜，見下"
                                        ],
                                        [
                                            "下墜調 (falling)",
                                            "`â`",
                                            "由高往低掉",
                                            "ไม่ `mâi`（不）"
                                        ],
                                        [
                                            "高調 (high)",
                                            "`á`",
                                            "高而平",
                                            "น้ำ `nám`（水）"
                                        ],
                                        [
                                            "上升調 (rising)",
                                            "`ǎ`",
                                            "由中往上揚",
                                            "หมา `mǎa`（狗）"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "泰文原字的聲調由「聲調符號 ่ ้ ๊ ๋」加上「輔音高低類」與「音節尾」共同決定。本文件拼音已直接標出實際調型，你不需要自己再推規則。想學推導，見 `course.html` UNIT 01 與 `TONE_GUIDE`。"
                       },
                       {
                           "type":  "h3",
                           "text":  "2.2 拼音慣例"
                       },
                       {
                           "type":  "ul",
                           "items":  [
                                         "長音用雙寫：`aa`、`ii`、`uu`、`ee`、`ɔɔ`、`ʉʉ`。",
                                         "送氣音加 `h`：`kh`、`ph`、`th`。",
                                         "`k`／`t`／`p` 結尾為「不除阻」的塞音（嘴巴到位但不放氣），不是英文的 k/t/p。",
                                         "`ʉ` 是介於「i」與「u」之間的音（舌位偏高、嘴唇不圓），近似華語「於」但更短。",
                                         "`ə` 是中央元音，近似華語輕聲的「呃」。"
                                     ]
                       },
                       {
                           "type":  "h3",
                           "text":  "2.3 給華語母語者的三個提醒"
                       },
                       {
                           "type":  "ol",
                           "items":  [
                                         "**泰文沒有「你」的萬用安全牌**。`คุณ`（khun）雖禮貌，但日常更常用 `พี่`（phîi，兄姊）、`น้อง`（nɔ́ɔng，弟妹）來稱呼陌生人與服務人員。",
                                         "**句尾語氣詞決定禮貌程度**，比動詞本身還關鍵。同一個句子換句尾，可能從「友善」變成「冷淡」。",
                                         "**不要直譯中文的「不好意思」**。泰國人靠 `ขอโทษ`（道歉）、`ขอ…หน่อย`（請給我…一點）、`เกรงใจ`（怕麻煩別人）這套系統。"
                                     ]
                       }
                   ]
    },
    {
        "heading":  "3. 語域階梯：從超口語到正式",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "同一個意思，依場合換「人稱 + 句尾」："
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "語域",
                                          "我",
                                          "你",
                                          "句尾",
                                          "範例（「我吃飽了」）"
                                      ],
                           "rows":  [
                                        [
                                            "🔥 超口語（死黨）",
                                            "กู `kuu`",
                                            "มึง `mʉng`",
                                            "วะ／ว่ะ `wá`",
                                            "กูอิ่มแล้วว่ะ `kuu ìm lɛ́ɛo wâ`"
                                        ],
                                        [
                                            "口語（朋友）",
                                            "เรา `rao` / ฉัน `chǎn`",
                                            "เธอ `thəə` / ชื่อ `chʉ̂ʉ`",
                                            "（常省略）",
                                            "เราอิ่มแล้ว `rao ìm lɛ́ɛo`"
                                        ],
                                        [
                                            "禮貌（一般社交）",
                                            "ผม `phǒm`（男）/ ฉัน `chǎn`（女）",
                                            "พี่／น้อง／คุณ",
                                            "ครับ `khráp` / ค่ะ `khâ`",
                                            "ผมอิ่มแล้วครับ `phǒm ìm lɛ́ɛo khráp`"
                                        ],
                                        [
                                            "正式（公文、面試）",
                                            "กระผม `krà-phǒm` / ดิฉัน `dì-chǎn`",
                                            "ท่าน `thâan`",
                                            "ครับผม `khráp-phǒm` / ค่ะ",
                                            "ผมอิ่มแล้วครับผม `phǒm ìm lɛ́ɛo khráp-phǒm`"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "⚠️ `ดิฉัน`（dì-chǎn）在口語裡偏僵硬，現代女性日常幾乎都用 `ฉัน`、`เรา`，或直接省略主詞。`กระผม` 更是正式場合才用。"
                       }
                   ]
    },
    {
        "heading":  "4. 語氣詞與禮貌系統（最重要的一章）",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "泰文的「溫度」幾乎都藏在一兩個字的句尾裡。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "語氣詞",
                                          "拼音",
                                          "功能",
                                          "例",
                                          "語氣"
                                      ],
                           "rows":  [
                                        [
                                            "ครับ",
                                            "khráp",
                                            "男性禮貌句尾（陳述、應答）",
                                            "ขอบคุณครับ",
                                            "禮貌、中性"
                                        ],
                                        [
                                            "ค่ะ",
                                            "khâ",
                                            "女性禮貌句尾（陳述）",
                                            "ขอบคุณค่ะ",
                                            "禮貌、中性"
                                        ],
                                        [
                                            "คะ",
                                            "khá",
                                            "女性禮貌句尾（問句、呼喚）",
                                            "ไปไหนคะ",
                                            "禮貌、詢問"
                                        ],
                                        [
                                            "นะ",
                                            "ná",
                                            "軟化、撒嬌、提醒",
                                            "รักนะ",
                                            "親近、溫柔"
                                        ],
                                        [
                                            "นะครับ／นะคะ",
                                            "ná-khráp / ná-khá",
                                            "禮貌地軟化",
                                            "ฝากด้วยนะครับ",
                                            "客氣請託"
                                        ],
                                        [
                                            "สิ",
                                            "sì",
                                            "催促、理所當然",
                                            "ไปสิ",
                                            "有點催"
                                        ],
                                        [
                                            "เลย",
                                            "loei",
                                            "強調「就這樣／完全」",
                                            "อร่อยเลย",
                                            "加強"
                                        ],
                                        [
                                            "จ้ะ／จ๊ะ",
                                            "jâ",
                                            "長輩對晚輩、親密",
                                            "ได้จ้ะ",
                                            "親切、上對下"
                                        ],
                                        [
                                            "จัง",
                                            "jang",
                                            "「好…喔」",
                                            "น่ารักจัง",
                                            "驚嘆、可愛"
                                        ],
                                        [
                                            "ป่ะ",
                                            "pà",
                                            "💬「要不要…？」超口語",
                                            "ไปป่ะ",
                                            "朋友間"
                                        ],
                                        [
                                            "หรอ／เหรอ",
                                            "rɔ̌ɔ / rə̌ə",
                                            "「真的嗎？」",
                                            "จริงหรอ",
                                            "口語驚訝"
                                        ],
                                        [
                                            "อ่ะ",
                                            "à",
                                            "「拿去／就是這樣」",
                                            "ให้อ่ะ",
                                            "隨手、隨性"
                                        ],
                                        [
                                            "วะ／ว่ะ",
                                            "wá",
                                            "🔥 粗魯句尾",
                                            "ไปว่ะ",
                                            "只對死黨"
                                        ],
                                        [
                                            "เนอะ",
                                            "nə́",
                                            "「對吧」尋求認同",
                                            "ดีเนอะ",
                                            "輕鬆共感"
                                        ],
                                        [
                                            "ล่ะ",
                                            "lâ",
                                            "追問「那…呢」",
                                            "แล้วเธอล่ะ",
                                            "反問"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "4.1 三個最容易踩雷的用法"
                       },
                       {
                           "type":  "ol",
                           "items":  [
                                         "**問句用 `คะ`，陳述用 `ค่ะ`**。女性說 `ไปไหนค่ะ` 會怪；應是 `ไปไหนคะ`。",
                                         "**對服務人員別用 `คุณ` 開頭**，用 `พี่` 更自然：`พี่ครับ เก็บเงินด้วย`。",
                                         "**`นะ` 加太多會顯得撒嬌**；商務場合用 `นะครับ／นะคะ` 才得體。"
                                     ]
                       },
                       {
                           "type":  "h3",
                           "text":  "4.2 「請、謝謝、對不起」的真實版本"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "中文",
                                          "教科書",
                                          "本地人日常",
                                          "備註"
                                      ],
                           "rows":  [
                                        [
                                            "請（給我）",
                                            "กรุณา ⚠️",
                                            "ขอ…หน่อย",
                                            "`กรุณา` 多見於告示"
                                        ],
                                        [
                                            "謝謝",
                                            "ขอบคุณมาก",
                                            "ขอบคุณครับ／ค่ะ 或 ขอบใจ（朋友）",
                                            "`มาก` 可加可不加"
                                        ],
                                        [
                                            "對不起",
                                            "ขอโทษ",
                                            "ขอโทษนะ／ขอโทษครับ",
                                            "加 `นะ` 更柔"
                                        ],
                                        [
                                            "沒關係",
                                            "ไม่เป็นไร",
                                            "ไม่เป็นไรครับ／ค่ะ",
                                            "也可用來婉拒"
                                        ],
                                        [
                                            "不好意思打擾",
                                            "ขอโทษที่รบกวน",
                                            "ขอโทษนะที่รบกวน",
                                            "商務常見"
                                        ]
                                    ]
                       }
                   ]
    },
    {
        "heading":  "5. 情境一：路邊攤與街頭小吃",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "路邊攤（`ร้านข้างทาง` / `แผงลอย`）的溝通重點是「短、快、明確」。句子越短越像本地人。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "พี่ครับ/คะ ขอเมนูหน่อย",
                                            "phîi khráp/khá, khɔ̌ɔ mee-nuu nɔ̀i",
                                            "older-sibling please, request menu a-little",
                                            "Can I see the menu?",
                                            "坐下來或有桌位時"
                                        ],
                                        [
                                            "เอาอันนี้",
                                            "ao an níi",
                                            "take item this",
                                            "I\u0027ll have this one",
                                            "指著菜色說"
                                        ],
                                        [
                                            "อันนี้เผ็ดไหม",
                                            "an níi phèt mǎi",
                                            "item this spicy?",
                                            "Is this spicy?",
                                            "必問"
                                        ],
                                        [
                                            "ไม่เผ็ดนะ",
                                            "mâi phèt ná",
                                            "not spicy (soften)",
                                            "Not spicy, please",
                                            "加 `นะ` 才不突兀"
                                        ],
                                        [
                                            "เผ็ดนิดหน่อย",
                                            "phèt ní-t nɔ̀i",
                                            "spicy tiny a-little",
                                            "Just a little spicy",
                                            "比「ไม่เผ็ด」實際"
                                        ],
                                        [
                                            "ไม่ใส่ผักชี",
                                            "mâi sài phàk chii",
                                            "not put cilantro",
                                            "No cilantro",
                                            "泰國人很常指定"
                                        ],
                                        [
                                            "ไม่ใส่น้ำตาล",
                                            "mâi sài nám taan",
                                            "not put sugar",
                                            "No sugar",
                                            "飲料與涼拌都適用"
                                        ],
                                        [
                                            "ขอเพิ่มอีก",
                                            "khɔ̌ɔ phə̂əm ìik",
                                            "request add more",
                                            "Can I get more?",
                                            "加飯、加醬"
                                        ],
                                        [
                                            "อร่อยมาก",
                                            "a-rɔ̀i mâak",
                                            "delicious very",
                                            "This is so good",
                                            "真心或客套都行"
                                        ],
                                        [
                                            "อิ่มแล้ว",
                                            "ìm lɛ́ɛo",
                                            "full already",
                                            "I\u0027m full",
                                            "婉拒再點"
                                        ],
                                        [
                                            "เก็บเงินด้วย",
                                            "kèp ngəən dûai",
                                            "collect money too",
                                            "Check, please",
                                            "結帳最常用"
                                        ],
                                        [
                                            "คิดเงินด้วย",
                                            "khít ngəən dûai",
                                            "calculate money too",
                                            "Bill, please",
                                            "與上句同義"
                                        ],
                                        [
                                            "ห่อกลับบ้าน",
                                            "hɔ̀r klàp bâan",
                                            "wrap return home",
                                            "To go / takeaway",
                                            "外帶"
                                        ],
                                        [
                                            "กินที่นี่",
                                            "kin thîi nîi",
                                            "eat place here",
                                            "For here",
                                            "內用"
                                        ],
                                        [
                                            "ใส่ถุงด้วย",
                                            "sài thǔng dûai",
                                            "put bag too",
                                            "Please bag it",
                                            "外帶時"
                                        ],
                                        [
                                            "ขอหลอดหน่อย",
                                            "khɔ̌ɔ lɔ̀ɔt nɔ̀i",
                                            "request straw a-little",
                                            "Can I get a straw?",
                                            "飲料攤"
                                        ],
                                        [
                                            "แพ้ถั่วลิสง",
                                            "phɛ́ɛ thùa lí-sǒng",
                                            "allergic peanuts",
                                            "I\u0027m allergic to peanuts",
                                            "過敏必說"
                                        ],
                                        [
                                            "ขอน้ำเปล่า",
                                            "khɔ̌ɔ nám plàao",
                                            "request water plain",
                                            "Plain water, please",
                                            "免費水常見"
                                        ],
                                        [
                                            "น้ำแข็งเปล่า",
                                            "nám khɛ̌ng plàao",
                                            "ice plain",
                                            "Just ice",
                                            "想喝免費冰水"
                                        ],
                                        [
                                            "เอาไข่เพิ่ม",
                                            "ao khài phə̂əm",
                                            "take egg add",
                                            "Add an egg",
                                            "打拋飯加蛋"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "5.1 街頭小吃關鍵詞"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "泰文",
                                          "拼音",
                                          "中文",
                                          "備註"
                                      ],
                           "rows":  [
                                        [
                                            "ข้าวผัด",
                                            "khâao phàt",
                                            "炒飯",
                                            "最基本"
                                        ],
                                        [
                                            "ผัดไทย",
                                            "phàt thai",
                                            "泰式炒河粉",
                                            "點餐常說 `ผัดไทยกุ้ง`（蝦）"
                                        ],
                                        [
                                            "ส้มตำ",
                                            "sôm tam",
                                            "青木瓜沙拉",
                                            "辣度差異極大"
                                        ],
                                        [
                                            "ต้มยำ",
                                            "tôm yam",
                                            "酸辣湯",
                                            "`ต้มยำกุ้ง` 蝦湯"
                                        ],
                                        [
                                            "ก๋วยเตี๋ยวเรือ",
                                            "kǔai-tǐao rʉʉa",
                                            "船麵",
                                            "小碗、重口味"
                                        ],
                                        [
                                            "ข้าวมันไก่",
                                            "khâao man kài",
                                            "海南雞飯",
                                            "配醬吃"
                                        ],
                                        [
                                            "ข้าวเหนียว",
                                            "khâao nǐao",
                                            "糯米",
                                            "東北主食"
                                        ],
                                        [
                                            "ไก่ย่าง",
                                            "kài yâang",
                                            "烤雞",
                                            "東北常見"
                                        ],
                                        [
                                            "ลาบ",
                                            "lâap",
                                            "涼拌肉末",
                                            "東北菜"
                                        ],
                                        [
                                            "หมูปิ้ง",
                                            "mǔu píng",
                                            "烤肉串",
                                            "街邊宵夜"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "5.2 辣度怎麼講才對"
                       },
                       {
                           "type":  "ul",
                           "items":  [
                                         "`ไม่เผ็ด`（mâi phèt）字面「不辣」，但攤販常理解成「少辣」。",
                                         "要**真的一點辣都不要**：`ไม่ใส่พริกเลย`（mâi sài phrík loei）。",
                                         "想「小辣」：`เผ็ดน้อยๆ`（phèt nɔ́i-nɔ́i）。",
                                         "想「正常辣」：`เผ็ดปกติ`（phèt pà-kà-tì）。",
                                         "想「很辣」：`เผ็ดมาก`（phèt mâak）。"
                                     ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "🏮 本地人很少說「微辣、中辣、大辣」這種分級；他們直接用 `ไม่เผ็ด / เผ็ดน้อย / เผ็ดปกติ / เผ็ดมาก`。"
                       }
                   ]
    },
    {
        "heading":  "6. 情境二：咖啡店與飲料",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "泰國手搖與咖啡文化極盛，甜度是主要戰場。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "ขอเมนูหน่อยครับ/ค่ะ",
                                            "khɔ̌ɔ mee-nuu nɔ̀i",
                                            "request menu a-little",
                                            "Menu, please",
                                            "連鎖店"
                                        ],
                                        [
                                            "เอาลาเต้ร้อน",
                                            "ao laa-têe rɔ́ɔn",
                                            "take latte hot",
                                            "Hot latte, please",
                                            "基本點法"
                                        ],
                                        [
                                            "หวานน้อย",
                                            "wǎan nɔ́i",
                                            "sweet little",
                                            "Less sweet",
                                            "最重要的一句"
                                        ],
                                        [
                                            "หวานปกติ",
                                            "wǎan pà-kà-tì",
                                            "sweet normal",
                                            "Normal sweetness",
                                            "還是很甜"
                                        ],
                                        [
                                            "ไม่ใส่น้ำตาล",
                                            "mâi sài nám taan",
                                            "not put sugar",
                                            "No sugar",
                                            "手搖"
                                        ],
                                        [
                                            "แยกน้ำแข็ง",
                                            "yɛ̂ɛk nám khɛ̌ng",
                                            "separate ice",
                                            "Ice on the side",
                                            "久坐必備"
                                        ],
                                        [
                                            "ใส่นมน้อย",
                                            "sài nom nɔ́i",
                                            "put milk little",
                                            "Less milk",
                                            "拿鐵"
                                        ],
                                        [
                                            "เอาแก้วเล็ก",
                                            "ao kɛ̂ɛo lék",
                                            "take glass small",
                                            "Small cup",
                                            "尺寸"
                                        ],
                                        [
                                            "เอาแก้วใหญ่",
                                            "ao kɛ̂ɛo yài",
                                            "take glass big",
                                            "Large cup",
                                            "尺寸"
                                        ],
                                        [
                                            "ใส่ถุงแยก",
                                            "sài thǔng yɛ̂ɛk",
                                            "put bag separate",
                                            "Bag separately",
                                            "外帶多杯"
                                        ],
                                        [
                                            "จ่ายพร้อมเพย์ได้ไหม",
                                            "jàai phrɔ́ɔm-phɛɛ dâi mǎi",
                                            "pay PromptPay can?",
                                            "Can I pay by PromptPay?",
                                            "掃碼付款"
                                        ],
                                        [
                                            "สแกนจ่ายได้ไหม",
                                            "sà-kɛɛn jàai dâi mǎi",
                                            "scan pay can?",
                                            "Can I scan to pay?",
                                            "QR 付款"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "⚠️ 教科書常教 `ฉันต้องการกาแฟ`（I need coffee）。日常點餐直接 `เอาลาเต้ครับ` 就好，`ต้องการ` 太書面。"
                       }
                   ]
    },
    {
        "heading":  "7. 情境三：市場議價",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "泰國市場（`ตลาด`）許多攤位可議價，但百貨、連鎖店、超商不行。議價要「笑笑的、別硬凹」。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "อันนี้เท่าไหร่",
                                            "an níi thâo-rài",
                                            "item this how-much",
                                            "How much is this?",
                                            "開場"
                                        ],
                                        [
                                            "กิโลละเท่าไหร่",
                                            "kì-loo lá thâo-rài",
                                            "kilo each how-much",
                                            "How much per kilo?",
                                            "秤重"
                                        ],
                                        [
                                            "แพงไปไหม",
                                            "phɛɛng pai mǎi",
                                            "expensive go?",
                                            "Isn\u0027t that a bit much?",
                                            "委婉殺價"
                                        ],
                                        [
                                            "ลดหน่อยได้ไหม",
                                            "lót nɔ̀i dâi mǎi",
                                            "reduce a-little can?",
                                            "Can you lower it a bit?",
                                            "最安全說法"
                                        ],
                                        [
                                            "ลดให้หน่อยนะ",
                                            "lót hâi nɔ̀i ná",
                                            "reduce for-me a-little (soften)",
                                            "Come on, give me a deal",
                                            "加 `นะ` 更軟"
                                        ],
                                        [
                                            "ถูกกว่านี้มีไหม",
                                            "thùuk kwàa níi mii mǎi",
                                            "cheap than this have?",
                                            "Do you have anything cheaper?",
                                            "比價"
                                        ],
                                        [
                                            "ซื้อสองแถมหนึ่งได้ไหม",
                                            "sʉ́ʉ sɔ̌ɔng thɛ̌ɛm nʉ̀ng dâi mǎi",
                                            "buy two free one can?",
                                            "Buy two get one free?",
                                            "大量"
                                        ],
                                        [
                                            "งั้นเอาแค่นี้",
                                            "ngán ao khɛ̂ɛ níi",
                                            "then take only this",
                                            "Then just this, please",
                                            "定案"
                                        ],
                                        [
                                            "รวมเท่าไหร่",
                                            "ruam thâo-rài",
                                            "total how-much",
                                            "What\u0027s the total?",
                                            "結帳"
                                        ],
                                        [
                                            "ทอนด้วยนะ",
                                            "thɔɔn dûai ná",
                                            "change too (soften)",
                                            "Please give change",
                                            "付現"
                                        ],
                                        [
                                            "ไม่มีแบงก์ย่อย",
                                            "mâi mii bɛ́ɛng yɔ̂i",
                                            "not have bill small",
                                            "I don\u0027t have small bills",
                                            "常見"
                                        ],
                                        [
                                            "ขอคิดดูก่อน",
                                            "khɔ̌ɔ khít duu kɔ̀ɔn",
                                            "request think look first",
                                            "Let me think about it",
                                            "想脫身"
                                        ],
                                        [
                                            "แล้วแต่พี่",
                                            "lɛ́ɛo tɛ̀ɛ phîi",
                                            "up-to older-sibling",
                                            "It\u0027s up to you (respectful)",
                                            "給對方台階"
                                        ],
                                        [
                                            "สแกนจ่ายได้ไหม",
                                            "sà-kɛɛn jàai dâi mǎi",
                                            "scan pay can?",
                                            "Can I scan to pay?",
                                            "行動支付"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "7.1 議價的文化分寸"
                       },
                       {
                           "type":  "ul",
                           "items":  [
                                         "先問價，再決定要不要殺。**不要一開口就砍半**，會被覺得沒誠意。",
                                         "一次砍 10–20% 較合理；喊太低可能直接被白眼。",
                                         "面帶微笑、語氣軟，成功率最高。`ลดหน่อยได้ไหม` 比 `แพงไป` 安全。",
                                         "百貨、超商、連鎖餐廳不議價；市場、路邊攤、觀光區才可試。"
                                     ]
                       }
                   ]
    },
    {
        "heading":  "8. 情境四：便利商店（7-Eleven）",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "泰國 7-Eleven 密度極高，店員多半親切、動作快。句子越短越好。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "เติมเงินหน่อย",
                                            "təəm ngəən nɔ̀i",
                                            "top-up money a-little",
                                            "Top up, please",
                                            "手機／錢包"
                                        ],
                                        [
                                            "เติมมือถือ",
                                            "təəm mʉʉ-thʉ̌ʉ",
                                            "top-up hand-held",
                                            "Top up my phone",
                                            "電信加值"
                                        ],
                                        [
                                            "เอากระป๋องนี้",
                                            "ao krà-pɔ̌ng níi",
                                            "take can this",
                                            "This can, please",
                                            "飲料"
                                        ],
                                        [
                                            "อุ่นให้หน่อย",
                                            "ùn hâi nɔ̀i",
                                            "warm for-me a-little",
                                            "Please heat it up",
                                            "微波"
                                        ],
                                        [
                                            "ขอถุงหิ้ว",
                                            "khɔ̌ɔ thǔng hîu",
                                            "request bag carry",
                                            "Can I get a bag?",
                                            "塑膠袋"
                                        ],
                                        [
                                            "ขอใบเสร็จ",
                                            "khɔ̌ɔ bai-sèt",
                                            "request receipt",
                                            "Receipt, please",
                                            "報帳"
                                        ],
                                        [
                                            "จ่ายเงินสด",
                                            "jàai ngəən sòt",
                                            "pay money cash",
                                            "Paying cash",
                                            "付現"
                                        ],
                                        [
                                            "จ่ายบัตร",
                                            "jàai bàt",
                                            "pay card",
                                            "Paying by card",
                                            "刷卡"
                                        ],
                                        [
                                            "สแกนจ่าย",
                                            "sà-kɛɛn jàai",
                                            "scan pay",
                                            "Scan to pay",
                                            "QR"
                                        ],
                                        [
                                            "มีอันนี้ไหม",
                                            "mii an níi mǎi",
                                            "have item this?",
                                            "Do you have this?",
                                            "找商品"
                                        ],
                                        [
                                            "หมดแล้วหรอ",
                                            "mòt lɛ́ɛo rɔ̌ɔ",
                                            "finish already really?",
                                            "Sold out already?",
                                            "缺貨"
                                        ],
                                        [
                                            "เอาอันนี้สองอัน",
                                            "ao an níi sɔ̌ɔng an",
                                            "take this two item",
                                            "Two of these, please",
                                            "數量"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "💬 `หมดแล้วหรอ`（sold out, really?）比書面的 `สินค้าหมดหรือไม่` 自然一百倍。"
                       }
                   ]
    },
    {
        "heading":  "9. 情境五：Grab、計程車與摩托計程車",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "曼谷塞車聞名，溝通重點是「定位、目的地、付款方式」。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "พี่ครับ ไป…",
                                            "phîi khráp, pai …",
                                            "older-sibling please, go …",
                                            "Hi, to … please",
                                            "上車先說"
                                        ],
                                        [
                                            "ไปส่งที่…",
                                            "pai sòng thîi …",
                                            "go deliver at …",
                                            "Take me to …",
                                            "目的地"
                                        ],
                                        [
                                            "ลงตรงนี้",
                                            "long trong níi",
                                            "descend here",
                                            "Stop here, please",
                                            "下車"
                                        ],
                                        [
                                            "จอดตรงนี้",
                                            "jɔ̀ɔt trong níi",
                                            "park here",
                                            "Pull over here",
                                            "同上"
                                        ],
                                        [
                                            "เลี้ยวซ้าย",
                                            "líao sáai",
                                            "turn left",
                                            "Turn left",
                                            "指路"
                                        ],
                                        [
                                            "เลี้ยวขวา",
                                            "líao khwǎa",
                                            "turn right",
                                            "Turn right",
                                            "指路"
                                        ],
                                        [
                                            "ตรงไปเรื่อยๆ",
                                            "trong pai rʉ̂ai-rʉ̂ai",
                                            "straight go continuously",
                                            "Keep going straight",
                                            "指路"
                                        ],
                                        [
                                            "อีกไกลไหม",
                                            "ìik klai mǎi",
                                            "more far?",
                                            "Is it much farther?",
                                            "確認"
                                        ],
                                        [
                                            "ถึงแล้ว",
                                            "thʉ̌ng lɛ́ɛo",
                                            "arrive already",
                                            "We\u0027ve arrived",
                                            "到達"
                                        ],
                                        [
                                            "กดมิเตอร์ด้วย",
                                            "kòt mí-tə̂ə dûai",
                                            "press meter too",
                                            "Please use the meter",
                                            "計程車必說"
                                        ],
                                        [
                                            "เหมาเท่าไหร่",
                                            "mào thâo-rài",
                                            "charter how-much",
                                            "How much for the whole trip?",
                                            "不跳表"
                                        ],
                                        [
                                            "รถติดมาก",
                                            "rót tìt mâak",
                                            "car stuck very",
                                            "Traffic is terrible",
                                            "聊天"
                                        ],
                                        [
                                            "กำลังไปครับ",
                                            "kam-lang pai khráp",
                                            "in-progress go",
                                            "On my way",
                                            "回司機"
                                        ],
                                        [
                                            "อยู่ตรงไหนครับ",
                                            "yùu trong nǎi khráp",
                                            "be where?",
                                            "Where are you?",
                                            "找司機"
                                        ],
                                        [
                                            "ผมรออยู่หน้า…",
                                            "phǒm rɔɔ yùu nâa …",
                                            "I wait be front …",
                                            "I\u0027m waiting in front of …",
                                            "定位"
                                        ],
                                        [
                                            "ค่าโดยสารเท่าไหร่",
                                            "khâa dooi-sǎan thâo-rài",
                                            "fare how-much",
                                            "How much is the fare?",
                                            "詢價"
                                        ],
                                        [
                                            "เก็บเงินยังไง",
                                            "kèp ngəən yang-ngai",
                                            "collect money how",
                                            "How do I pay?",
                                            "付款"
                                        ],
                                        [
                                            "จ่ายเงินสดได้ไหม",
                                            "jàai ngəən sòt dâi mǎi",
                                            "pay cash can?",
                                            "Can I pay cash?",
                                            "Grab"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "9.1 摩托計程車（วิน）文化"
                       },
                       {
                           "type":  "ul",
                           "items":  [
                                         "路口的 `วินมอเตอร์ไซค์`（win mɔɔ-təə-sai）是排班摩托計程車，穿背心。",
                                         "上車前先講目的地與價錢：`ไป…เท่าไหร่ครับ`。",
                                         "短程常是固定價，長程可先講好 `เหมา`。",
                                         "一定要有安全帽；司機通常會給。"
                                     ]
                       }
                   ]
    },
    {
        "heading":  "10. 情境六：LINE 聊天",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "LINE 是泰國的通訊霸主。打字有大量縮寫、狀聲與語氣詞。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "打出來",
                                          "拼音",
                                          "意思",
                                          "備註"
                                      ],
                           "rows":  [
                                        [
                                            "555",
                                            "—",
                                            "哈哈哈",
                                            "泰文「5」念 `ha`，越多越好笑"
                                        ],
                                        [
                                            "5555+",
                                            "—",
                                            "笑死",
                                            "拉長版"
                                        ],
                                        [
                                            "อิอิ",
                                            "ì-ì",
                                            "呵呵",
                                            "靦腆笑"
                                        ],
                                        [
                                            "55555555",
                                            "—",
                                            "笑到不行",
                                            "長度即強度"
                                        ],
                                        [
                                            "กินข้าวยัง",
                                            "kin khâao yang",
                                            "吃飯了嗎",
                                            "最日常的關心"
                                        ],
                                        [
                                            "นอนยัง",
                                            "nɔɔn yang",
                                            "睡了嗎",
                                            "晚安前"
                                        ],
                                        [
                                            "ทำไรอยู่",
                                            "tham rai yùu",
                                            "在幹嘛",
                                            "`อะไร` → `ไร`"
                                        ],
                                        [
                                            "ว่างป่ะ",
                                            "wâang pà",
                                            "有空嗎",
                                            "超口語"
                                        ],
                                        [
                                            "ไปป่ะ",
                                            "pai pà",
                                            "去嗎／走啊",
                                            "邀約"
                                        ],
                                        [
                                            "จริงดิ",
                                            "jing dì",
                                            "真的假的",
                                            "驚訝"
                                        ],
                                        [
                                            "งั้นหรอ",
                                            "ngán rɔ̌ɔ",
                                            "是喔",
                                            "敷衍或驚訝"
                                        ],
                                        [
                                            "อ่อ",
                                            "ɔ̀ɔ",
                                            "喔～原來",
                                            "恍然大悟"
                                        ],
                                        [
                                            "อืม",
                                            "ʉm",
                                            "嗯",
                                            "中性回應"
                                        ],
                                        [
                                            "โอเค",
                                            "oo-khee",
                                            "OK",
                                            "通用"
                                        ],
                                        [
                                            "จัดไป",
                                            "jàt pai",
                                            "衝啊／照辦",
                                            "爽快答應"
                                        ],
                                        [
                                            "เดี๋ยว",
                                            "dǐao",
                                            "等一下",
                                            "也可指「待會」"
                                        ],
                                        [
                                            "แป๊บนึง",
                                            "pɛ́p nʉng",
                                            "一下子",
                                            "安撫"
                                        ],
                                        [
                                            "ไว้คุยกัน",
                                            "wái khui kan",
                                            "再聊",
                                            "收尾"
                                        ],
                                        [
                                            "ฝันดี",
                                            "fǎn dii",
                                            "好夢",
                                            "睡前"
                                        ],
                                        [
                                            "ขอโทษที่ตอบช้า",
                                            "khɔ̌ɔ-thôot thîi tɔ̀ɔp cháa",
                                            "抱歉回慢了",
                                            "常見"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "10.1 聊天縮寫對照"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "縮寫",
                                          "全寫",
                                          "拼音",
                                          "意思"
                                      ],
                           "rows":  [
                                        [
                                            "ไร",
                                            "อะไร",
                                            "a-rai",
                                            "什麼"
                                        ],
                                        [
                                            "ทำไม → ทามมาย",
                                            "ทำไม",
                                            "tham-mai",
                                            "為什麼（裝可愛）"
                                        ],
                                        [
                                            "ป่ะ",
                                            "หรือเปล่า",
                                            "rʉ̌ʉ plào",
                                            "嗎（疑問）"
                                        ],
                                        [
                                            "หรอ",
                                            "เหรอ",
                                            "rə̌ə",
                                            "真的嗎"
                                        ],
                                        [
                                            "555",
                                            "—",
                                            "—",
                                            "哈哈"
                                        ],
                                        [
                                            "จ้า",
                                            "จ้ะ",
                                            "jâ",
                                            "好喔（親切）"
                                        ],
                                        [
                                            "คับ／ค่า",
                                            "ครับ／ค่ะ",
                                            "khráp / khâ",
                                            "禮貌句尾的口語拼寫"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "⚠️ 教科書的 `คุณกำลังทำอะไรอยู่`（What are you doing?）在 LINE 太正式；本地人打 `ทำไรอยู่`。"
                       }
                   ]
    },
    {
        "heading":  "11. 情境七：辦公室閒聊",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "泰國職場重視「和諧」與「階層」。稱呼用 `พี่`／`น้อง`，別直呼名字加姓。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "กินข้าวเที่ยงยัง",
                                            "kin khâao thîang yang",
                                            "eat rice noon yet",
                                            "Had lunch yet?",
                                            "午休前"
                                        ],
                                        [
                                            "ประชุมกี่โมง",
                                            "pra-chum kìi moong",
                                            "meeting what-time",
                                            "What time\u0027s the meeting?",
                                            "日常"
                                        ],
                                        [
                                            "เลิกงานกี่โมง",
                                            "lə̂ək ngaan kìi moong",
                                            "finish work what-time",
                                            "What time do you get off?",
                                            "下班"
                                        ],
                                        [
                                            "เป็นไงบ้าง",
                                            "pen ngai bâang",
                                            "be how some",
                                            "How\u0027s it going?",
                                            "萬用關心"
                                        ],
                                        [
                                            "เหนื่อยไหม",
                                            "nʉ̀ai mǎi",
                                            "tired?",
                                            "You tired?",
                                            "關心"
                                        ],
                                        [
                                            "เครียดเลย",
                                            "khrîat loei",
                                            "stressed totally",
                                            "So stressed",
                                            "抱怨"
                                        ],
                                        [
                                            "สู้ๆนะ",
                                            "sûu-sûu ná",
                                            "fight-fight (soften)",
                                            "Hang in there",
                                            "打氣神句"
                                        ],
                                        [
                                            "ขอตัวก่อนนะ",
                                            "khɔ̌ɔ tua kɔ̀ɔn ná",
                                            "request body first (soften)",
                                            "I\u0027ll get going",
                                            "先離開"
                                        ],
                                        [
                                            "ไปก่อนนะ",
                                            "pai kɔ̀ɔn ná",
                                            "go first (soften)",
                                            "I\u0027m heading out",
                                            "下班"
                                        ],
                                        [
                                            "เดี๋ยวตามไป",
                                            "dǐao taam pai",
                                            "wait follow go",
                                            "I\u0027ll catch up",
                                            "會議"
                                        ],
                                        [
                                            "ฝากเนื้อฝากตัวด้วย",
                                            "fàak nʉ́ʉa fàak tua dûai",
                                            "entrust body entrust self too",
                                            "Please look after me",
                                            "新進自我介紹"
                                        ],
                                        [
                                            "กินเลี้ยงที่ไหน",
                                            "kin líaŋ thîi nǎi",
                                            "eat feast where",
                                            "Where\u0027s the company dinner?",
                                            "聚餐"
                                        ],
                                        [
                                            "หัวหน้าว่าไง",
                                            "hǔa-nâa wâa ngai",
                                            "boss say how",
                                            "What did the boss say?",
                                            "探口風"
                                        ],
                                        [
                                            "ขอโทษที่รบกวน",
                                            "khɔ̌ɔ-thôot thîi róp-kuan",
                                            "sorry that disturb",
                                            "Sorry to bother you",
                                            "請教前"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "11.1 職場稱呼速記"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "對象",
                                          "稱呼",
                                          "拼音",
                                          "備註"
                                      ],
                           "rows":  [
                                        [
                                            "資深同事",
                                            "พี่",
                                            "phîi",
                                            "男女通用"
                                        ],
                                        [
                                            "資淺同事",
                                            "น้อง",
                                            "nɔ́ɔng",
                                            "男女通用"
                                        ],
                                        [
                                            "主管",
                                            "หัวหน้า",
                                            "hǔa-nâa",
                                            "也可加 `พี่`"
                                        ],
                                        [
                                            "客戶",
                                            "ลูกค้า",
                                            "lûuk-kháa",
                                            "對外"
                                        ],
                                        [
                                            "同事",
                                            "เพื่อนร่วมงาน",
                                            "phʉ̂an rûam ngaan",
                                            "書面／介紹"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "🏮 `สู้ๆ`（sûu-sûu）字面是「打、打」，實際是「加油、撐住」，泰國人天天用，等於華語的「加油」。"
                       }
                   ]
    },
    {
        "heading":  "12. 情境八：交友軟體與曖昧",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "泰國交友軟體（Tinder、Bumble、Line OpenChat）用語直接但重禮貌。`คุย`（chat）常帶「曖昧期」意味。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "โสดป่ะ",
                                            "sòot pà",
                                            "single?",
                                            "You single?",
                                            "直接問"
                                        ],
                                        [
                                            "คุยอยู่ป่ะ",
                                            "khui yùu pà",
                                            "chatting be?",
                                            "Are you seeing someone?",
                                            "確認"
                                        ],
                                        [
                                            "ทำอาชีพอะไร",
                                            "tham aa-chîip a-rai",
                                            "do profession what",
                                            "What do you do?",
                                            "破冰"
                                        ],
                                        [
                                            "อยู่จังหวัดไหน",
                                            "yùu jang-wàt nǎi",
                                            "live province where",
                                            "Which province are you in?",
                                            "遠距"
                                        ],
                                        [
                                            "ขอไลน์หน่อยได้ไหม",
                                            "khǎw laai nòi dâi mǎi",
                                            "request LINE a-little can?",
                                            "Can I get your LINE?",
                                            "換平台"
                                        ],
                                        [
                                            "น่ารักจัง",
                                            "nâa rák jang",
                                            "cute very",
                                            "You\u0027re so cute",
                                            "讚美"
                                        ],
                                        [
                                            "ถูกใจเลย",
                                            "thùuk jai loei",
                                            "hit heart totally",
                                            "I really like you",
                                            "表白"
                                        ],
                                        [
                                            "ชอบแบบนี้",
                                            "chɔ̂ɔp bɛ̀ɛp níi",
                                            "like style this",
                                            "I like this type",
                                            "撩"
                                        ],
                                        [
                                            "ไว้เจอกันนะ",
                                            "wái jəə kan ná",
                                            "keep meet each-other (soften)",
                                            "Let\u0027s meet sometime",
                                            "邀約"
                                        ],
                                        [
                                            "ยินดีที่ได้รู้จัก",
                                            "yin-dii thîi dâi rúu-jàk",
                                            "glad that got know",
                                            "Nice to meet you",
                                            "禮貌"
                                        ],
                                        [
                                            "คิดถึงนะ",
                                            "khít thʉ̌ng ná",
                                            "think reach (soften)",
                                            "Miss you",
                                            "曖昧"
                                        ],
                                        [
                                            "รักนะ",
                                            "rák ná",
                                            "love (soften)",
                                            "Love you",
                                            "情侶"
                                        ],
                                        [
                                            "งอนอยู่นะ",
                                            "ngɔɔn yùu ná",
                                            "sulk be (soften)",
                                            "I\u0027m sulking (playful)",
                                            "撒嬌"
                                        ],
                                        [
                                            "ง้อหน่อย",
                                            "ngɔ́ɔ nɔ̀i",
                                            "coax a-little",
                                            "Come make up with me",
                                            "和好"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "12.1 感情階段用語"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "泰文",
                                          "拼音",
                                          "意思",
                                          "說明"
                                      ],
                           "rows":  [
                                        [
                                            "คุย",
                                            "khui",
                                            "曖昧聊天",
                                            "尚未交往"
                                        ],
                                        [
                                            "จีบ",
                                            "jìip",
                                            "追求",
                                            "主動出擊"
                                        ],
                                        [
                                            "กิ๊ก",
                                            "kík",
                                            "曖昧對象／地下情",
                                            "帶點不正當"
                                        ],
                                        [
                                            "แฟน",
                                            "fɛɛn",
                                            "男女朋友",
                                            "正式交往"
                                        ],
                                        [
                                            "เลิก",
                                            "lə̂ək",
                                            "分手",
                                            "通用"
                                        ],
                                        [
                                            "อกหัก",
                                            "òk hàk",
                                            "心碎",
                                            "失戀"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "⚠️ 教科書的 `ฉันรักคุณ`（I love you）在曖昧期太隆重，像在背台詞。真實情侶說 `รักนะ` 或 `คิดถึง`。"
                       }
                   ]
    },
    {
        "heading":  "13. 情境九：家族 LINE 群組",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "家族群組（`กลุ่มครอบครัว`）是泰國長輩的舞台：長輩用 `จ้ะ`、`นะลูก`，晚輩要禮貌。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "กินข้าวหรือยัง",
                                            "kin khâao rʉ̌ʉ yang",
                                            "eat rice or not-yet",
                                            "Have you eaten?",
                                            "長輩日常問候"
                                        ],
                                        [
                                            "ดูแลสุขภาพด้วยนะ",
                                            "duu-lɛɛ sùk-khà-phâap dûai ná",
                                            "care health too (soften)",
                                            "Take care of your health",
                                            "長輩關心"
                                        ],
                                        [
                                            "ดูแลตัวเองด้วยนะ",
                                            "duu-lɛɛ tua eeng dûai ná",
                                            "care self too (soften)",
                                            "Take care of yourself",
                                            "同上"
                                        ],
                                        [
                                            "กลับบ้านเมื่อไหร่",
                                            "klàp bâan mʉ̂a-rài",
                                            "return home when",
                                            "When are you coming home?",
                                            "催回家"
                                        ],
                                        [
                                            "โอนเงินให้แล้วนะ",
                                            "oon ngəən hâi lɛ́ɛo ná",
                                            "transfer money give already (soften)",
                                            "I\u0027ve sent the money",
                                            "孝親"
                                        ],
                                        [
                                            "ฝากบอก…ด้วย",
                                            "fàak bɔ̀ɔk … dûai",
                                            "entrust tell … too",
                                            "Please tell … for me",
                                            "轉達"
                                        ],
                                        [
                                            "คิดถึงเหมือนกัน",
                                            "khít thʉ̌ng mʉ̌an kan",
                                            "miss same each-other",
                                            "Miss you too",
                                            "回應"
                                        ],
                                        [
                                            "ราตรีสวัสดิ์ ⚠️",
                                            "raa-trii sà-wàt",
                                            "good night (formal)",
                                            "Good night",
                                            "太文藝，改用 `ฝันดี`"
                                        ],
                                        [
                                            "ฝันดีนะ",
                                            "fǎn dii ná",
                                            "dream good (soften)",
                                            "Sweet dreams",
                                            "睡前"
                                        ],
                                        [
                                            "กินยาแล้วยัง",
                                            "kin yaa lɛ́ɛo yang",
                                            "eat medicine already yet",
                                            "Taken your medicine?",
                                            "長輩關心"
                                        ],
                                        [
                                            "ไม่ต้องห่วง",
                                            "mâi tɔ̂ng hùang",
                                            "not need worry",
                                            "Don\u0027t worry",
                                            "安撫"
                                        ],
                                        [
                                            "เดี๋ยวกลับไปหา",
                                            "dǐao klàp pai hǎa",
                                            "wait return go find",
                                            "I\u0027ll come visit soon",
                                            "承諾"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "13.1 親屬稱謂（家族群組高頻）"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "泰文",
                                          "拼音",
                                          "中文",
                                          "備註"
                                      ],
                           "rows":  [
                                        [
                                            "พ่อ",
                                            "phɔ̂ɔ",
                                            "爸爸",
                                            ""
                                        ],
                                        [
                                            "แม่",
                                            "mɛ̂ɛ",
                                            "媽媽",
                                            ""
                                        ],
                                        [
                                            "ปู่",
                                            "pùu",
                                            "爺爺（父系）",
                                            ""
                                        ],
                                        [
                                            "ย่า",
                                            "yâa",
                                            "奶奶（父系）",
                                            ""
                                        ],
                                        [
                                            "ตา",
                                            "taa",
                                            "外公",
                                            ""
                                        ],
                                        [
                                            "ยาย",
                                            "yaai",
                                            "外婆",
                                            ""
                                        ],
                                        [
                                            "ลุง",
                                            "lung",
                                            "伯／叔（父母兄）",
                                            ""
                                        ],
                                        [
                                            "ป้า",
                                            "pâa",
                                            "姑／姨（父母姊）",
                                            ""
                                        ],
                                        [
                                            "น้า",
                                            "náa",
                                            "舅／姨（母之弟妹）",
                                            ""
                                        ],
                                        [
                                            "อา",
                                            "aa",
                                            "叔／姑（父之弟妹）",
                                            ""
                                        ],
                                        [
                                            "พี่",
                                            "phîi",
                                            "兄姊",
                                            ""
                                        ],
                                        [
                                            "น้อง",
                                            "nɔ́ɔng",
                                            "弟妹",
                                            ""
                                        ],
                                        [
                                            "หลาน",
                                            "lǎan",
                                            "孫／姪甥",
                                            ""
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "🏮 泰國人稱呼長輩常用「關係詞 + 名字」：`ป้าสมศรี`、`ลุงชัย`，直接叫名字會失禮。"
                       }
                   ]
    },
    {
        "heading":  "14. 情境十：夜生活與酒吧",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "泰國夜生活場合多，但**對人不禮貌的搭訕會失敗**。重點是輕鬆、尊重、別硬來。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "ขอเบียร์หนึ่งที่",
                                            "khɔ̌ɔ bia nʉ̀ng thîi",
                                            "request beer one glass",
                                            "One beer, please",
                                            "點酒"
                                        ],
                                        [
                                            "ขอเมนูค็อกเทล",
                                            "khɔ̌ɔ mee-nuu khɔ́k-teel",
                                            "request menu cocktail",
                                            "Cocktail menu, please",
                                            "酒吧"
                                        ],
                                        [
                                            "ไม่ใส่แอลกอฮอล์",
                                            "mâi sài ae-kɔɔ-hɔɔ",
                                            "not put alcohol",
                                            "No alcohol",
                                            "無酒精"
                                        ],
                                        [
                                            "เปิดถึงกี่โมง",
                                            "pə̀ət thʉ̌ng kìi moong",
                                            "open until what-time",
                                            "What time do you close?",
                                            "時間"
                                        ],
                                        [
                                            "ที่นี่มีดนตรีสดไหม",
                                            "thîi nîi mii don-trii sòt mǎi",
                                            "here have music live?",
                                            "Is there live music?",
                                            "氣氛"
                                        ],
                                        [
                                            "ขอเปิดโต๊ะ",
                                            "khɔ̌ɔ pə̀ət tó",
                                            "request open table",
                                            "Table for us, please",
                                            "入座"
                                        ],
                                        [
                                            "เก็บเงินด้วย",
                                            "kèp ngəən dûai",
                                            "collect money too",
                                            "Check, please",
                                            "結帳"
                                        ],
                                        [
                                            "แยกจ่ายได้ไหม",
                                            "yɛ̂ɛk jàai dâi mǎi",
                                            "separate pay can?",
                                            "Can we split the bill?",
                                            "AA"
                                        ],
                                        [
                                            "ขอถ่ายรูปหน่อย",
                                            "khɔ̌ɔ thàai rûup nɔ̀i",
                                            "request take photo a-little",
                                            "Can I take a photo?",
                                            "拍照前問"
                                        ],
                                        [
                                            "ขอโทษนะ ขอตัวก่อน",
                                            "khɔ̌ɔ-thôot ná, khɔ̌ɔ tua kɔ̀ɔn",
                                            "sorry (soften), excuse first",
                                            "Sorry, I have to go",
                                            "禮貌脫身"
                                        ],
                                        [
                                            "ไม่เป็นไรครับ/ค่ะ",
                                            "mâi pen rai khráp/khâ",
                                            "not be anything",
                                            "No thanks / I\u0027m fine",
                                            "婉拒"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "14.1 搭訕的安全說法"
                       },
                       {
                           "type":  "ul",
                           "items":  [
                                         "先聊場合、音樂、飲料，別一開口就要 LINE。",
                                         "想認識：`ขอคุยด้วยได้ไหม`（khɔ̌ɔ khui dûai dâi mǎi，can I talk with you?）。",
                                         "被拒絕就 `ไม่เป็นไรครับ/ค่ะ`，別糾纏。泰國人對「不給台階」很敏感。"
                                     ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "🔥 酒吧裡會聽到 `มึง`、`กู`、`ว่ะ`，那是熟人酒桌語言。你對陌生人用會直接被歸類為沒禮貌。"
                       }
                   ]
    },
    {
        "heading":  "15. 情境十一：交朋友與家庭聚會",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "被邀請到泰國人家裡是大事，語言重點是「謙虛、感謝、讚美」。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "ขอบคุณที่เชิญนะ",
                                            "khɔ̀ɔp-khun thîi chəən ná",
                                            "thank that invite (soften)",
                                            "Thanks for inviting me",
                                            "受邀"
                                        ],
                                        [
                                            "บ้านสวยจัง",
                                            "bâan sǔai jang",
                                            "house beautiful very",
                                            "Your home is lovely",
                                            "讚美"
                                        ],
                                        [
                                            "อาหารอร่อยมาก",
                                            "aa-hǎan a-rɔ̀i mâak",
                                            "food delicious very",
                                            "The food is amazing",
                                            "必說"
                                        ],
                                        [
                                            "ขอเพิ่มอีกหน่อยได้ไหม",
                                            "khɔ̌ɔ phə̂əm ìik nɔ̀i dâi mǎi",
                                            "request add more a-little can?",
                                            "Can I have a bit more?",
                                            "捧場"
                                        ],
                                        [
                                            "กินเยอะๆนะ",
                                            "kin yə̂-yə̂ ná",
                                            "eat a-lot (soften)",
                                            "Eat up!",
                                            "主人勸菜"
                                        ],
                                        [
                                            "อิ่มมากแล้ว",
                                            "ìm mâak lɛ́ɛo",
                                            "full very already",
                                            "I\u0027m really full",
                                            "婉拒"
                                        ],
                                        [
                                            "ไม่ต้องเกรงใจ",
                                            "mâi tɔ̂ng kreeng-jai",
                                            "not need be-considerate",
                                            "Don\u0027t be shy / help yourself",
                                            "主人常說"
                                        ],
                                        [
                                            "เกรงใจจัง",
                                            "kreeng-jai jang",
                                            "considerate very",
                                            "I feel bad to impose",
                                            "客人回應"
                                        ],
                                        [
                                            "ขอโทษที่มาช้า",
                                            "khɔ̌ɔ-thôot thîi maa cháa",
                                            "sorry that come late",
                                            "Sorry I\u0027m late",
                                            "遲到"
                                        ],
                                        [
                                            "กลับก่อนนะ",
                                            "klàp kɔ̀ɔn ná",
                                            "return first (soften)",
                                            "I\u0027ll head home first",
                                            "告辭"
                                        ],
                                        [
                                            "ขอบคุณสำหรับวันนี้นะ",
                                            "khɔ̀ɔp-khun sǎm-ràp wan níi ná",
                                            "thank for day this (soften)",
                                            "Thanks for today",
                                            "收尾"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "15.1 兩個泰國社交核心詞"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "泰文",
                                          "拼音",
                                          "意思",
                                          "為什麼重要"
                                      ],
                           "rows":  [
                                        [
                                            "เกรงใจ",
                                            "kreeng-jai",
                                            "怕麻煩別人、不好意思",
                                            "泰國人際關係的核心；拒絕與請託都繞著它"
                                        ],
                                        [
                                            "น้ำใจ",
                                            "nám jai",
                                            "心意、人情味",
                                            "讚美人慷慨常用 `มีน้ำใจ`"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "🏮 `ไม่ต้องเกรงใจ`（don\u0027t be polite/hesitant）是主人最常說的一句，等於「別客氣、盡量吃」。"
                       }
                   ]
    },
    {
        "heading":  "16. 情境十二：緊急與醫療",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "緊急時句子要短、關鍵詞要清楚。先講「誰、哪裡、多嚴重」。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "Thai",
                                          "Romanization",
                                          "Literal",
                                          "Natural English",
                                          "Context"
                                      ],
                           "rows":  [
                                        [
                                            "ช่วยด้วย",
                                            "chûai dûai",
                                            "help too",
                                            "Help!",
                                            "求救"
                                        ],
                                        [
                                            "เรียกรถพยาบาลให้หน่อย",
                                            "rîak rót phá-yaa-baan hâi nɔ̀i",
                                            "call ambulance for-me a-little",
                                            "Call an ambulance",
                                            "緊急"
                                        ],
                                        [
                                            "เรียกตำรวจด้วย",
                                            "rîak tam-rùat dûai",
                                            "call police too",
                                            "Call the police too",
                                            "報警"
                                        ],
                                        [
                                            "เจ็บตรงนี้",
                                            "jèp trong níi",
                                            "hurt here",
                                            "It hurts here",
                                            "指位置"
                                        ],
                                        [
                                            "ปวดหัวมาก",
                                            "pùat hǔa mâak",
                                            "ache head very",
                                            "Bad headache",
                                            "症狀"
                                        ],
                                        [
                                            "เป็นไข้",
                                            "pen khâi",
                                            "be fever",
                                            "I have a fever",
                                            "發燒"
                                        ],
                                        [
                                            "ท้องเสีย",
                                            "thɔ́ɔng sǐa",
                                            "stomach spoil",
                                            "Diarrhea",
                                            "腸胃"
                                        ],
                                        [
                                            "แพ้ยา",
                                            "phɛ́ɛ yaa",
                                            "allergic medicine",
                                            "Allergic to medicine",
                                            "必說"
                                        ],
                                        [
                                            "แพ้อาหารทะเล",
                                            "phɛ́ɛ aa-hǎan thá-lee",
                                            "allergic food sea",
                                            "Allergic to seafood",
                                            "過敏"
                                        ],
                                        [
                                            "มีประกันไหม",
                                            "mii pra-kan mǎi",
                                            "have insurance?",
                                            "Do you have insurance?",
                                            "醫院"
                                        ],
                                        [
                                            "โรงพยาบาลอยู่ไหน",
                                            "roong phá-yaa-baan yùu nǎi",
                                            "hospital where",
                                            "Where\u0027s the hospital?",
                                            "問路"
                                        ],
                                        [
                                            "ขอยาแก้ปวด",
                                            "khɔ̌ɔ yaa kɛ̂ɛ pùat",
                                            "request medicine fix ache",
                                            "Can I get a painkiller?",
                                            "藥局"
                                        ],
                                        [
                                            "ไม่สบาย",
                                            "mâi sà-baai",
                                            "not comfortable",
                                            "I\u0027m sick / unwell",
                                            "通用"
                                        ],
                                        [
                                            "รู้สึกเวียนหัว",
                                            "rúu-sʉ̀k wian hǔa",
                                            "feel dizzy head",
                                            "I feel dizzy",
                                            "症狀"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "⚠️ 教科書的 `ฉันไม่สบาย` 其實可用，但更常直接說症狀：`ปวดหัว`、`เป็นไข้`。"
                       }
                   ]
    },
    {
        "heading":  "17. 地區變體：北部、東北、南部",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "泰國不只是「標準泰語」。聽懂地區詞，旅行與交友都大加分。"
                       },
                       {
                           "type":  "h3",
                           "text":  "17.1 東北（อีสาน / Isaan）"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "標準泰語",
                                          "東北話",
                                          "拼音",
                                          "意思"
                                      ],
                           "rows":  [
                                        [
                                            "กิน",
                                            "กิ๋น",
                                            "kǐn",
                                            "吃"
                                        ],
                                        [
                                            "ไม่",
                                            "บ่",
                                            "bɔ̀",
                                            "不"
                                        ],
                                        [
                                            "มาก",
                                            "หลาย",
                                            "lǎai",
                                            "很多"
                                        ],
                                        [
                                            "รัก",
                                            "ฮัก",
                                            "hák",
                                            "愛"
                                        ],
                                        [
                                            "นะ（句尾）",
                                            "เด้อ",
                                            "də̂ə",
                                            "語氣詞"
                                        ],
                                        [
                                            "สนุก",
                                            "ม่วน",
                                            "mùan",
                                            "好玩"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "17.2 北部（คำเมือง / Northern）"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "標準泰語",
                                          "北話",
                                          "拼音",
                                          "意思"
                                      ],
                           "rows":  [
                                        [
                                            "กิน",
                                            "กิ๋น",
                                            "kǐn",
                                            "吃"
                                        ],
                                        [
                                            "พูด",
                                            "อู้",
                                            "ûu",
                                            "說"
                                        ],
                                        [
                                            "นะ（句尾）",
                                            "เจ้า",
                                            "jâo",
                                            "禮貌語氣詞"
                                        ],
                                        [
                                            "สนุก",
                                            "ม่วน",
                                            "mùan",
                                            "好玩"
                                        ],
                                        [
                                            "อร่อย",
                                            "หรอย",
                                            "rɔ̌i",
                                            "好吃（部分地區）"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "17.3 南部（ใต้ / Southern）"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "標準泰語",
                                          "南話",
                                          "拼音",
                                          "意思"
                                      ],
                           "rows":  [
                                        [
                                            "อร่อย",
                                            "หรอย",
                                            "rɔ̌i",
                                            "好吃"
                                        ],
                                        [
                                            "พูด",
                                            "แหลง",
                                            "lɛɛng",
                                            "說"
                                        ],
                                        [
                                            "ไป",
                                            "หลบ",
                                            "lóp",
                                            "去／離開"
                                        ],
                                        [
                                            "ไหม（疑問）",
                                            "หม้าย",
                                            "mâai",
                                            "嗎"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "🏮 東北話與寮語高度相通；北部話（คำเมือง）與標準泰語差異大，當地人會視你嘗試說而加分。"
                       }
                   ]
    },
    {
        "heading":  "18. 俚語與流行語彙",
        "blocks":  [
                       {
                           "type":  "table",
                           "header":  [
                                          "泰文",
                                          "拼音",
                                          "字面",
                                          "實際意思",
                                          "語域"
                                      ],
                           "rows":  [
                                        [
                                            "ฟิน",
                                            "fin",
                                            "—",
                                            "超爽、很享受",
                                            "年輕口語"
                                        ],
                                        [
                                            "จุง",
                                            "jung",
                                            "—",
                                            "非常（裝可愛）",
                                            "撒嬌"
                                        ],
                                        [
                                            "โคตร",
                                            "khôot",
                                            "極",
                                            "超級（可好可壞）",
                                            "口語"
                                        ],
                                        [
                                            "แซ่บ",
                                            "sɛ̂ɛp",
                                            "辣",
                                            "夠味、讚",
                                            "東北／口語"
                                        ],
                                        [
                                            "เกรียน",
                                            "krian",
                                            "—",
                                            "屁孩、愛鬧",
                                            "網路"
                                        ],
                                        [
                                            "มโน",
                                            "má-noo",
                                            "—",
                                            "自己腦補",
                                            "網路"
                                        ],
                                        [
                                            "งง",
                                            "ngong",
                                            "—",
                                            "困惑",
                                            "通用"
                                        ],
                                        [
                                            "จิ้น",
                                            "jîn",
                                            "—",
                                            "幻想配對",
                                            "粉絲圈"
                                        ],
                                        [
                                            "ติ่ง",
                                            "tìng",
                                            "—",
                                            "狂粉",
                                            "粉絲圈"
                                        ],
                                        [
                                            "เบอร์",
                                            "bəə",
                                            "號碼",
                                            "很酷、有型",
                                            "年輕"
                                        ],
                                        [
                                            "ปัง",
                                            "pang",
                                            "爆炸",
                                            "很讚、很成功",
                                            "流行"
                                        ],
                                        [
                                            "จัดเต็ม",
                                            "jàt tem",
                                            "排滿",
                                            "全力以赴",
                                            "流行"
                                        ],
                                        [
                                            "ของมันต้องมี",
                                            "khɔ̌ɔng man tɔ̂ng mii",
                                            "這東西必須有",
                                            "必買、跟風",
                                            "廣告流行語"
                                        ],
                                        [
                                            "ม่วน",
                                            "mùan",
                                            "—",
                                            "好玩",
                                            "東北／北"
                                        ],
                                        [
                                            "หรอย",
                                            "rɔ̌i",
                                            "—",
                                            "好吃",
                                            "南"
                                        ]
                                    ]
                       },
                       {
                           "type":  "h3",
                           "text":  "18.1 使用分寸"
                       },
                       {
                           "type":  "ul",
                           "items":  [
                                         "以上多為**年輕人口語**，正式場合、對長輩、商務書信一律不用。",
                                         "`โคตร` 可褒可貶：`โคตรดี`（讚爆）、`โคตรแย่`（爛爆）。",
                                         "`เกรียน`、`มโน` 帶調侃，別對不熟的人用。"
                                     ]
                       }
                   ]
    },
    {
        "heading":  "19. 教科書句型退場清單",
        "blocks":  [
                       {
                           "type":  "p",
                           "text":  "以下是課本常見、但本地人日常**很少照樣說**的句子。不是錯，是「不像真人」。"
                       },
                       {
                           "type":  "table",
                           "header":  [
                                          "教科書句",
                                          "拼音",
                                          "問題",
                                          "本地人怎麼說"
                                      ],
                           "rows":  [
                                        [
                                            "สบายดีไหม",
                                            "sà-baai dii mǎi",
                                            "像問卷／翻譯腔",
                                            "กินข้าวหรือยัง / เป็นไงบ้าง"
                                        ],
                                        [
                                            "ฉันรักคุณ",
                                            "chǎn rák khun",
                                            "太隆重、像台詞",
                                            "รักนะ / คิดถึง"
                                        ],
                                        [
                                            "ดิฉัน",
                                            "dì-chǎn",
                                            "口語偏僵",
                                            "ฉัน / เรา"
                                        ],
                                        [
                                            "ครับผม",
                                            "khráp-phǒm",
                                            "過度正式",
                                            "ครับ"
                                        ],
                                        [
                                            "กรุณา…",
                                            "ka-rú-naa",
                                            "告示用語",
                                            "ขอ…หน่อย"
                                        ],
                                        [
                                            "ใช่หรือไม่ใช่",
                                            "châi rʉ̌ʉ mâi châi",
                                            "太書面",
                                            "ใช่ป่ะ / ใช่ไหม"
                                        ],
                                        [
                                            "ขอให้โชคดี",
                                            "khɔ̌ɔ hâi chôok dii",
                                            "偏正式",
                                            "โชคดีนะ"
                                        ],
                                        [
                                            "ราตรีสวัสดิ์",
                                            "raa-trii sà-wàt",
                                            "文藝",
                                            "ฝันดี"
                                        ],
                                        [
                                            "ยินดีต้อนรับ",
                                            "yin-dii tɔ̂ɔn-ráp",
                                            "招牌用語",
                                            "（口頭少用）"
                                        ],
                                        [
                                            "โรงแรมอยู่ที่ไหน",
                                            "roong-rɛɛm yùu thîi nǎi",
                                            "太完整",
                                            "โรงแรมอยู่ไหน"
                                        ],
                                        [
                                            "คุณชื่ออะไร",
                                            "khun chʉ̂ʉ a-rai",
                                            "可但偏硬",
                                            "ชื่ออะไรครับ/คะ"
                                        ],
                                        [
                                            "ฉันต้องการ…",
                                            "chǎn tɔ̂ng-kaan",
                                            "書面",
                                            "เอา…"
                                        ],
                                        [
                                            "ไม่เข้าใจ",
                                            "mâi khâo-jai",
                                            "可用但偏中性",
                                            "งง（口語）"
                                        ],
                                        [
                                            "ฉันหิว",
                                            "chǎn hǐu",
                                            "文法對但不自然",
                                            "หิวแล้ว"
                                        ]
                                    ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "原則：**能省主詞就省、能短就短、句尾加對語氣詞**，就會立刻從「課本泰語」變成「街頭泰語」。"
                       }
                   ]
    },
    {
        "heading":  "20. 文化與禮貌注意事項",
        "blocks":  [
                       {
                           "type":  "ol",
                           "items":  [
                                         "**合十禮（wai）**：對長輩、僧侶、正式場合用；對服務生、平輩可省略，說 `ขอบคุณครับ/ค่ะ` 即可。",
                                         "**頭與腳**：頭是神聖的，別摸別人頭；腳別指人或指佛。",
                                         "**皇室**：對皇室與佛像極度尊重，別開玩笑、別亂評論。",
                                         "**面子與間接**：泰國人少直接說「不」。`ไม่เป็นไร`、`ขอคิดดูก่อน`、`แล้วแต่พี่` 都可能是婉拒。",
                                         "**เกรงใจ**：怕麻煩別人是美德。請託前先 `ขอโทษที่รบกวน`。",
                                         "**音量**：公共場合大聲會被視為失禮；生氣時「心涼」（`ใจเย็นๆ`，冷靜點）。",
                                         "**稱呼服務人員**：用 `พี่`，不用 `คุณ`；招手用掌心向下輕擺，別用食指。",
                                         "**小費**：非強制，但按摩、餐廳、飯店可給 20–100 泰銖。",
                                         "**宗教場合**：進寺廟著長褲長裙、脫鞋、女性勿觸碰僧侶。",
                                         "**拍照**：拍人前先問 `ขอถ่ายรูปหน่อยได้ไหม`。"
                                     ]
                       }
                   ]
    },
    {
        "heading":  "21. 20 句保命口語速查",
        "blocks":  [
                       {
                           "type":  "table",
                           "header":  [
                                          "#",
                                          "Thai",
                                          "Romanization",
                                          "意思"
                                      ],
                           "rows":  [
                                        [
                                            "1",
                                            "สวัสดีครับ/ค่ะ",
                                            "sà-wàt-dii khráp/khâ",
                                            "你好"
                                        ],
                                        [
                                            "2",
                                            "ขอบคุณครับ/ค่ะ",
                                            "khɔ̀ɔp-khun khráp/khâ",
                                            "謝謝"
                                        ],
                                        [
                                            "3",
                                            "ขอโทษครับ/ค่ะ",
                                            "khɔ̌ɔ-thôot khráp/khâ",
                                            "對不起"
                                        ],
                                        [
                                            "4",
                                            "ไม่เป็นไร",
                                            "mâi pen rai",
                                            "沒關係"
                                        ],
                                        [
                                            "5",
                                            "เท่าไหร่ครับ/คะ",
                                            "thâo-rài khráp/khá",
                                            "多少錢"
                                        ],
                                        [
                                            "6",
                                            "ลดหน่อยได้ไหม",
                                            "lót nɔ̀i dâi mǎi",
                                            "可以算便宜點嗎"
                                        ],
                                        [
                                            "7",
                                            "เอาอันนี้",
                                            "ao an níi",
                                            "我要這個"
                                        ],
                                        [
                                            "8",
                                            "ไม่เผ็ด",
                                            "mâi phèt",
                                            "不要辣"
                                        ],
                                        [
                                            "9",
                                            "หวานน้อย",
                                            "wǎan nɔ́i",
                                            "少糖"
                                        ],
                                        [
                                            "10",
                                            "ห่อกลับบ้าน",
                                            "hɔ̀r klàp bâan",
                                            "外帶"
                                        ],
                                        [
                                            "11",
                                            "เก็บเงินด้วย",
                                            "kèp ngəən dûai",
                                            "結帳"
                                        ],
                                        [
                                            "12",
                                            "ไป…ครับ/ค่ะ",
                                            "pai … khráp/khâ",
                                            "去…"
                                        ],
                                        [
                                            "13",
                                            "ลงตรงนี้",
                                            "long trong níi",
                                            "在這裡下車"
                                        ],
                                        [
                                            "14",
                                            "กดมิเตอร์ด้วย",
                                            "kòt mí-tə̂ə dûai",
                                            "請跳表"
                                        ],
                                        [
                                            "15",
                                            "ช่วยด้วย",
                                            "chûai dûai",
                                            "救命"
                                        ],
                                        [
                                            "16",
                                            "พูดช้าๆหน่อย",
                                            "phûut cháa-cháa nɔ̀i",
                                            "請說慢一點"
                                        ],
                                        [
                                            "17",
                                            "ไม่เข้าใจ",
                                            "mâi khâo-jai",
                                            "聽不懂"
                                        ],
                                        [
                                            "18",
                                            "ขอไลน์หน่อยได้ไหม",
                                            "khǎw laai nòi dâi mǎi",
                                            "可以加你的 LINE 嗎？"
                                        ],
                                        [
                                            "19",
                                            "คิดถึงนะ",
                                            "khít thʉ̌ng ná",
                                            "想你"
                                        ],
                                        [
                                            "20",
                                            "สู้ๆนะ",
                                            "sûu-sûu ná",
                                            "加油"
                                        ]
                                    ]
                       }
                   ]
    },
    {
        "heading":  "附：延伸閱讀（本專案內）",
        "blocks":  [
                       {
                           "type":  "ul",
                           "items":  [
                                         "`course.html`：發音、聲調、文法與 12 單元系統課程。",
                                         "`js/course-data.js`：60 核心詞、30 救命句型的資料來源。",
                                         "`README.md`：專案功能與資料模型。",
                                         "`AGENTS.md`：若要新增泰文內容到 App，必讀的資料與詞典規則。",
                                         "`ACCESSIBILITY.md`：無障礙自動與人工檢查清單。"
                                     ]
                       },
                       {
                           "type":  "blockquote",
                           "text":  "本文件為情境式補充教材，刻意保留口語、俚語與地區變體；正式場合請回到第 3 節的「正式語域」表達。"
                       }
                   ]
    }
];
