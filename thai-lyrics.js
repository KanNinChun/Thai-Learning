const SONG_LYRICS = [
    {
      id: "song-spring-the-toys-nont",
      title: "ดอกไม้ที่รอฝน (spring)",
      artist: "THE TOYS & NONT TANONT",
      url: "https://www.youtube.com/watch?v=pPa1d5cC8M4",
      lines: [
        {
          th: "จำได้ไหมดอกไม้ดอกนั้นที่ฉันปลูกมันกับเธอ เมื่อวันที่เราอยู่ข้างกัน",
          rom: "jam dâai mǎi dàwk-máai dàwk nán thîi chǎn plùuk man gàp thoer mʉ̂ʉa wan thîi rao yùu khâang gan",
          cn: "還記得那朵花嗎？那是我和你一起種下的，在我們並肩相伴的那一天。",
        },
        {
          th: "ฉันดูแลอยู่อย่างดีในทุกวัน",
          rom: "chǎn duu-lɛɛ yùu yàang dii nai thúk wan",
          cn: "我每天都好好地照顧著它。",
        },
        {
          th: "แต่มันจะสวยเป็นพิเศษ เมื่อตอนที่ฝนพรำ",
          rom: "tɛ̀ɛ man jà sǔai pen phísèet mʉ̂ʉa tawn thîi fǒn phram",
          cn: "但它在細雨紛飛的時候，會顯得格外美麗。",
        },
        {
          th: "จำได้ไหมอะไรที่เราชอบทำด้วยกันเมื่อวันเธออยู่กับฉัน",
          rom: "jam dâai mǎi à-rai thîi rao châawp tham dûai gan mʉ̂ʉa wan thoer yùu gàp chǎn",
          cn: "還記得我們以前喜歡一起做的事嗎？在你有我陪伴的那段日子裡。",
        },
        {
          th: "ฉันยังทำแบบเดิมในทุกวัน",
          rom: "chǎn yang tham bɛ̀ɛp doem nai thúk wan",
          cn: "我每天依然做著一樣的事。",
        },
        {
          th: "แต่มันไม่เห็นมีความสุข เมื่อเราต้องไกลกัน",
          rom: "tɛ̀ɛ man mâi hěn mii khwaam-sùk mʉ̂ʉa rao tâwng glai gan",
          cn: "但當我們不得不分隔兩地時，卻感覺不到快樂。",
        },
        {
          th: "ฝันฉันก็ซ้ำซ้ำทุกวันมีเพียงภาพเธอในนั้น",
          rom: "fǎn chǎn gâw sám-sám thúk wan mii phiiang phâap thoer nai nán",
          cn: "我的夢每天都在重複，裡面只有你的身影。",
        },
        {
          th: "ได้แค่รอและรอวันที่ดอกไม้จะบานอีกครั้ง (ฮา)",
          rom: "dâai khɛ̂ɛ raw lɛ́ raw wan thîi dàwk-máai jà baan ìik khráng (haa)",
          cn: "只能一遍又一遍地等待，等著花朵再次盛開的那一天。",
        },
        {
          th: "มีคนคิดถึงเธอแล้วเธอรู้สึกได้หรือเปล่า",
          rom: "mii khon khít-thʉ̌ng thoer lɛ́ɛw thoer rúu-sʉ̀k dâai rʉ̌ʉ plàao",
          cn: "有個人正在想念你，你能感覺到嗎？",
        },
        {
          th: "คนที่คิดถึงเธอนั่งมองฟ้าและคิดถึงวันเก่า",
          rom: "khon thîi khít-thʉ̌ng thoer nâng mawng fáa lɛ́ khít-thʉ̌ng wan gào",
          cn: "想念你的那個人，正坐著望向天空，回想著過去的日子。",
        },
        {
          th: "กี่ราตรีที่เลยผ่านแต่ละคืนช่างยาวนาน",
          rom: "gìi raa-trii thîi loei phàan tɛ̀ɛ-lá khuʉn châang yaao naan",
          cn: "多少個夜晚悄悄流逝，每一夜都如此漫長。",
        },
        {
          th: "ทุกนาทีมันนานดั่งชั่วนิรันดร์",
          rom: "thúk naa-thii man naan dàng chûa-ní-ran",
          cn: "每一分鐘都長得像永遠一樣。",
        },
        {
          th: "มีคนคิดถึงเธอเขามีแค่เธอยามตื่นและฝัน",
          rom: "mii khon khít-thʉ̌ng thoer khǎo mii khɛ̂ɛ thoer yaam tʉ̀ʉn lɛ́ fǎn",
          cn: "有個人在想念你，無論醒著還是做夢，他心裡都只有你。",
        },
        {
          th: "ทรมานเหลือเกินเมื่อไรจะวันนั้น",
          rom: "tháw-rá-maan lʉ̌a-goen mʉ̂ʉa-rài jà wan nán",
          cn: "真是太煎熬了，那一天究竟什麼時候才會到來？",
        },
        {
          th: "วันที่เธอจะกลับมา วันที่ได้อยู่ข้างกัน",
          rom: "wan thîi thoer jà glàp maa wan thîi dâai yùu khâang gan",
          cn: "你回來的那一天，能夠再次待在彼此身邊的那一天。",
        },
        {
          th: "ดอกไม้ที่รอฝนก็เหมือนคนทางนี้ที่รอเธอ",
          rom: "dàwk-máai thîi raw fǒn gâw mǔean khon thaang níi thîi raw thoer",
          cn: "等待雨水的花朵，就像在這裡等著你的我。",
        },
        {
          th: "Wake up in the morning ก็เป็นแบบเดิมในทุกเช้า",
          rom: "Wake up in the morning gâw pen bɛ̀ɛp doem nai thúk cháo",
          cn: "Wake up in the morning，每個早晨也還是老樣子。",
        },
        {
          th: "ใช้ชีวิตอีกวันและอีกวันไปด้วยความเหงา",
          rom: "chái chii-wít ìik wan lɛ́ ìik wan pai dûai khwaam-ngǎo",
          cn: "一天又一天地過著生活，伴隨著孤單。",
        },
        {
          th: "คิดยังคิดแค่เพียงแต่เรื่องเรา",
          rom: "khít yang khít khɛ̂ɛ phiiang tɛ̀ɛ rʉ̂ʉang rao",
          cn: "心裡還是只想著我們之間的事。",
        },
        {
          th: "แต่ไม่รู้ว่าเธอจะเป็นบ้างหรือเปล่า",
          rom: "tɛ̀ɛ mâi rúu wâa thoer jà pen bâang rʉ̌ʉ plàao",
          cn: "但不知道你是不是也一樣？",
        },
        {
          th: "Baby I dont wanna know อยู่ที่ไหน",
          rom: "Baby I dont wanna know yùu thîi nǎi",
          cn: "Baby I dont wanna know，你究竟在哪裡？",
        },
        {
          th: "ก็แค่ในบางเวลาที่ฉันได้กลิ่นดอกไม้",
          rom: "gâw khɛ̂ɛ nai baang wee-laa thîi chǎn dâai glìn dàwk-máai",
          cn: "只是偶爾在我聞到花香的時候，",
        },
        {
          th: "สมองมันยังเข้าใจว่าเธอยืนอยู่ทางซ้าย",
          rom: "sà-mǎawng man yang khâo-jai wâa thoer yʉʉn yùu thaang sáai",
          cn: "大腦還是以為你就站在左邊。",
        },
        {
          th: "จิตใต้สำนึกบอกว่าเธอไม่ไปไหน",
          rom: "jìt tâi sǎm-nʉ́k bàawk wâa thoer mâi pai nǎi",
          cn: "潛意識告訴我，你沒有離開去任何地方。",
        },
        {
          th: "Every time I think about you",
          rom: "Every time I think about you",
          cn: "Every time I think about you，",
        },
        {
          th: "ฉันทรมานแบบที่เธอไม่เคยรู้ (โวโว้)",
          rom: "chǎn tháw-rá-maan bɛ̀ɛp thîi thoer mâi khoei rúu (woo-woo)",
          cn: "我承受著你從未知道的煎熬。",
        },
        {
          th: "ฝันฉันก็ซ้ำซ้ำทุกวันมีเพียงภาพเธอในนั้น",
          rom: "fǎn chǎn gâw sám-sám thúk wan mii phiiang phâap thoer nai nán",
          cn: "我的夢每天都在重複，裡面只有你的身影。",
        },
        {
          th: "ได้แค่รอและรอวันที่ดอกไม้จะบานอีกครั้ง (ฮา)",
          rom: "dâai khɛ̂ɛ raw lɛ́ raw wan thîi dàwk-máai jà baan ìik khráng (haa)",
          cn: "只能一遍又一遍地等待，等著花朵再次盛開的那一天。",
        },
        {
          th: "มีคนคิดถึงเธอแล้วเธอรู้สึกได้หรือเปล่า",
          rom: "mii khon khít-thʉ̌ng thoer lɛ́ɛw thoer rúu-sʉ̀k dâai rʉ̌ʉ plàao",
          cn: "有個人正在想念你，你能感覺到嗎？",
        },
        {
          th: "คนที่คิดถึงเธอนั่งมองฟ้าและคิดถึงวันเก่า",
          rom: "khon thîi khít-thʉ̌ng thoer nâng mawng fáa lɛ́ khít-thʉ̌ng wan gào",
          cn: "想念你的那個人，正坐著望向天空，回想著過去的日子。",
        },
        {
          th: "กี่ราตรีที่เลยผ่านแต่ละคืนช่างยาวนาน",
          rom: "gìi raa-trii thîi loei phàan tɛ̀ɛ-lá khuʉn châang yaao naan",
          cn: "多少個夜晚悄悄流逝，每一夜都如此漫長。",
        },
        {
          th: "ทุกนาทีมันนานดั่งชั่วนิรันดร์",
          rom: "thúk naa-thii man naan dàng chûa-ní-ran",
          cn: "每一分鐘都長得像永遠一樣。",
        },
        {
          th: "มีคนคิดถึงเธอ เขามีแค่เธอยามตื่นและฝัน",
          rom: "mii khon khít-thʉ̌ng thoer · khǎo mii khɛ̂ɛ thoer yaam tʉ̀ʉn lɛ́ fǎn",
          cn: "有個人在想念你，無論醒著還是做夢，他心裡都只有你。",
        },
        {
          th: "ทรมานเหลือเกินเมื่อไรจะวันนั้น",
          rom: "tháw-rá-maan lʉ̌a-goen mʉ̂ʉa-rài jà wan nán",
          cn: "真是太煎熬了，那一天究竟什麼時候才會到來？",
        },
        {
          th: "วันที่เธอจะกลับมา วันที่ได้อยู่ข้างกัน",
          rom: "wan thîi thoer jà glàp maa · wan thîi dâai yùu khâang gan",
          cn: "你回來的那一天，能夠再次待在彼此身邊的那一天。",
        },
        {
          th: "ดอกไม้ที่รอฝนก็เหมือนคนทางนี้ที่รอเธอ",
          rom: "dàwk-máai thîi raw fǒn gâw mǔean khon thaang níi thîi raw thoer",
          cn: "等待雨水的花朵，就像在這裡等著你的我。",
        },
        {
          th: "มีคนคิดถึงเธอแล้วเธอรู้สึกได้หรือเปล่า",
          rom: "mii khon khít-thʉ̌ng thoer lɛ́ɛw thoer rúu-sʉ̀k dâai rʉ̌ʉ plàao",
          cn: "有個人正在想念你，你能感覺到嗎？",
        },
        {
          th: "คนที่คิดถึงเธอนั่งมองฟ้าและคิดถึงวันเก่า",
          rom: "khon thîi khít-thʉ̌ng thoer nâng mawng fáa lɛ́ khít-thʉ̌ng wan gào",
          cn: "想念你的那個人，正坐著望向天空，回想著過去的日子。",
        },
        {
          th: "กี่ราตรีที่เลยผ่านแต่ละคืนช่างยาวนาน (โฮโฮ้)",
          rom: "gìi raa-trii thîi loei phàan tɛ̀ɛ-lá khuʉn châang yaao naan (hoo-hoo)",
          cn: "多少個夜晚悄悄流逝，每一夜都如此漫長。（喔喔）",
        },
        {
          th: "ทุกนาทีมันนานดั่งชั่วนิรันดร์ (ชั่วนิรันดร์)",
          rom: "thúk naa-thii man naan dàng chûa-ní-ran (chûa-ní-ran)",
          cn: "每一分鐘都長得像永遠一樣。（永遠）",
        },
        {
          th: "มีคนคิดถึงเธอ",
          rom: "mii khon khít-thʉ̌ng thoer",
          cn: "有個人在想念你，",
        },
        {
          th: "เขามีแค่เธอยามตื่นและฝัน",
          rom: "khǎo mii khɛ̂ɛ thoer yaam tʉ̀ʉn lɛ́ fǎn",
          cn: "他心裡只有你，無論醒著還是做夢。",
        },
        {
          th: "ทรมานเหลือเกิน",
          rom: "tháw-rá-maan lʉ̌a-goen",
          cn: "真是太煎熬了，",
        },
        {
          th: "เมื่อไรจะวันนั้น",
          rom: "mʉ̂ʉa-rài jà wan nán",
          cn: "那一天究竟什麼時候才會到來？",
        },
        {
          th: "วันที่เธอจะกลับมาวันที่ได้อยู่ข้างกัน",
          rom: "wan thîi thoer jà glàp maa wan thîi dâai yùu khâang gan",
          cn: "你回來的那一天，能夠再次待在彼此身邊的那一天。",
        },
        {
          th: "ดอกไม้ที่รอฝนก็เหมือนคนทางนี้ที่รอเธอ",
          rom: "dàwk-máai thîi raw fǒn gâw mǔean khon thaang níi thîi raw thoer",
          cn: "等待雨水的花朵，就像在這裡等著你的我。",
        },
        {
          th: "รอเธอ",
          rom: "raw thoer",
          cn: "等著你。",
        },
        {
          th: "โอ้โว้โว how about",
          rom: "ôo wôo wôo how about",
          cn: "喔～喔～喔～ how about",
        },
        {
          th: "I, I missing you",
          rom: "I, I missing you",
          cn: "I, I missing you，我好想你。",
        },
      ],
    },
    {
      id: "song-yim-antarai-porzax",
      title: "ยิ้มอันตราย (Dangerous Smile)",
      artist: "PORZAX",
      url: "https://www.youtube.com/watch?v=DWobDpsgQUc",
      lines: [
        {
          th: "วันๆ ก็วุ่นวายอยู่กับเรื่องของเธอ",
          rom: "wan-wan gôr wûn-waai yùu gàp rʉ̂ang khǎwng thəə",
          cn: "每天都被你的事情搞得團團轉。",
        },
        {
          th: "เธอฟังเพลงอะไรฉันก็ฟังเหมือนเธอ",
          rom: "thəə fang phleeng à-rai chǎn gôr fang mʉ̌an thəə",
          cn: "你聽什麼歌，我也跟著聽一樣的。",
        },
        {
          th: "ดูดีแบบมี style ไม่รู้ว่าลูกใคร",
          rom: "duu dii bɛ̀ɛp mii style mâi rúu wâa lûuk khrai",
          cn: "好看又有型，不知道是誰家的孩子。",
        },
        {
          th: "หนูแทบไม่รู้ตัวหนูเลยด้วยซ้ำว่าทำพี่กลุ้มใจ",
          rom: "nǔu thɛ̂ɛp mâi rúu tua nǔu loei dûai sám wâa tham phîi glûm jai",
          cn: "我幾乎沒察覺，甚至不知道自己讓你煩心。",
        },
        {
          th: "เธอฟังเพลงนอกแต่ผมชอบเพลงไทย",
          rom: "thəə fang phleeng nâwk tɛ̀ɛ phǒm châawp phleeng thai",
          cn: "你聽外國歌，但我喜歡泰文歌。",
        },
        {
          th: "ที่ไม่ยอมให้เธอ Kiss เพราะพี่ติดเกรงใจ",
          rom: "thîi mâi yawm hâi thəə Kiss phráw phîi dtìt greeng jai",
          cn: "不讓你 Kiss，因為我怕不好意思、顧慮太多。",
        },
        {
          th: "บางทีผมไม่รู้ว่ามันเป็นที่เพราะรักหรือประเพณี",
          rom: "baang-thii phǒm mâi rúu wâa man pen thîi phráw rák rʉ̌ʉ bprà-phee-nii",
          cn: "有時我不知道那是因為愛，還是因為傳統。",
        },
        {
          th: "ชุดเธอรัดรูป Oh crazy",
          rom: "chút thəə rát rûup Oh crazy",
          cn: "你的衣服很貼身，Oh crazy。",
        },
        {
          th: "เธอรู้ใช่ไหม เธอสัมผัสมันได้ใช่ไหม",
          rom: "thəə rúu châi mǎi thəə sǎm-phàt man dâai châi mǎi",
          cn: "你知道吧？你感受得到吧？",
        },
        {
          th: "เธออยู่เฉยๆ แต่ฉันไปพลาดรักเธอเอง ช่วยไม่ได้",
          rom: "thəə yùu chəəi-chəəi tɛ̀ɛ chǎn pai phlâat rák thəə eeng chûai mâi dâai",
          cn: "你就這樣待著，我卻自己不小心愛上你，沒辦法。",
        },
        {
          th: "เธอมีรอยยิ้มอันตรายที่ได้มาจากกรรมพันธุ์",
          rom: "thəə mii raawy yím an-dtà-raai thîi dâai maa jàak gam-má-phan",
          cn: "你有危險的笑容，是遺傳來的。",
        },
        {
          th: "ยิ้มทีโลกละลาย ไอ้ฉันก็ดันไม่ทันระวัง",
          rom: "yím thii lôok lá-laai âi chǎn gôr dan mâi than rá-wang",
          cn: "一笑就讓世界融化，而我偏偏沒來得及提防。",
        },
        {
          th: "ฉันพลาดไปหลงรักเธอกลางคืนก็นอนละเมอ",
          rom: "chǎn phlâat pai lǒng rák thəə glaang khuʉn gôr naawn lá-məə",
          cn: "我不小心愛上你，夜裡睡覺也夢囈。",
        },
        {
          th: "ถึงคราวซวยแล้วสิเรา",
          rom: "thʉ̌ng khraao suai lɛ́ɛw sì rao",
          cn: "這下輪到我們倒楣了。",
        },
        {
          th: "ถ้าสำหรับพี่หนูยังเด็ก ไม่รู้เข้าใจในรักหรือยัง",
          rom: "thâa sǎm-ràp phîi nǔu yang dék mâi rúu khâo-jai nai rák rʉ̌ʉ yang",
          cn: "如果對你來說我還小，不知道懂不懂愛。",
        },
        {
          th: "กลัวว่ารักแล้วจะเจ็บ ไม่อยากให้ความสัมพันธ์เราพัง",
          rom: "glua wâa rák lɛ́ɛw jà jèp mâi yàak hâi khwaam-sǎm-phan rao phang",
          cn: "怕愛了會痛，不想讓我們的關係破裂。",
        },
        {
          th: "เธอทำให้วุ่นวายหมดทั้งตัวและหัวใจ",
          rom: "thəə tham hâi wûn-waai mòt tháng tua lɛ́ hǔa-jai",
          cn: "你讓我全身和心都亂了。",
        },
        {
          th: "ฉันไม่เคยเป็นแบบนี้เลย",
          rom: "chǎn mâi khoei pen bɛ̀ɛp níi loei",
          cn: "我從來沒有這樣過。",
        },
        {
          th: "เรื่องความรักผมไม่ถนัดเลยจริงๆ",
          rom: "rʉ̂ang khwaam-rák phǒm mâi thà-nàt loei jing-jing",
          cn: "感情的事我真的不擅長。",
        },
        {
          th: "เธอกับผมพอเทียบกันคนละระดับเลยจริงๆ",
          rom: "thəə gàp phǒm phaw thîap gan khon-lá rá-dàp loei jing-jing",
          cn: "你和我一比，真的差了一個等級。",
        },
        {
          th: "หนูชอบหนุ่มตี๋ พี่เลยไม่กล้าด้านจีบ",
          rom: "nǔu châawp nùm dtǐi phîi loei mâi glâa dâan jìip",
          cn: "你喜歡華裔男生，所以我不敢太主動搭訕。",
        },
        {
          th: "เอาตรงๆผมก็ตี๋แต่ว่าเป็นตี๋หน้าหิด",
          rom: "ao dtrong-dtrong phǒm gôr dtǐi tɛ̀ɛ wâa pen dtǐi nâa hìt",
          cn: "說真的我也是華裔，只是長得普通的華裔。",
        },
        {
          th: "บางคนบอกรักสักพักดันไป",
          rom: "baang khon bàwk rák sàk phák dan pai",
          cn: "有些人說愛了一陣子就走了。",
        },
        {
          th: "คนที่รักกันนานๆเขาบอกรักกันยังไง",
          rom: "khon thîi rák gan naan-naan khǎo bàwk rák gan yang ngai",
          cn: "相愛很久的人，是怎麼說愛的呢？",
        },
        {
          th: "2000 ต้นหยอด 2000 ปลาย",
          rom: "2000 dtôn yàwt 2000 bplaai",
          cn: "兩千開頭存、兩千收尾存（理財梗）。",
        },
        {
          th: "จะไม่พูดว่าตลอดแต่ให้กอดยันตาย",
          rom: "jà mâi phûut wâa dtà-làwt tɛ̀ɛ hâi gâwt yan dtaai",
          cn: "不會說「永遠」，但會抱到死。",
        },
        {
          th: "สรุปว่าเธอจะรักไม่รัก หรือจะทักไม่ทัก",
          rom: "sà-rùp wâa thəə jà rák mâi rák rʉ̌ʉ jà thák mâi thák",
          cn: "總之你要愛不愛，或要不要打招呼。",
        },
        {
          th: "หรือจะพักไม่พัก ก็ตาม Feel",
          rom: "rʉ̌ʉ jà phák mâi phák gôr dtaam Feel",
          cn: "還是要不要休息，都隨你感覺。",
        },
        {
          th: "แต่ถ้าเกิดว่าเธอนั้นไม่ได้รัก",
          rom: "tɛ̀ɛ thâa gə̀ət wâa thəə nán mâi dâai rák",
          cn: "但如果你並不愛。",
        },
        {
          th: "ก็อย่ามา Touch มา Touch",
          rom: "gôr yàa maa Touch maa Touch",
          cn: "就別來 Touch 來 Touch。",
        },
        {
          th: "ถ้าเกิดว่า Touch ว่า Touch ฉันตาม Kill",
          rom: "thâa gə̀ət wâa Touch wâa Touch chǎn dtaam Kill",
          cn: "要是 Touch 又 Touch，我就跟著 Kill。",
        },
        {
          th: "เธอจะกลัวไปทำไมเราไม่ใช่ดาราเราขายเพลงไม่ได้ขายดราม่า",
          rom: "thəə jà glua pai tham-mai rao mâi châi daa-raa rao khǎai phleeng mâi dâai khǎai draa-mâa",
          cn: "你怕什麼，我們不是明星，賣歌不賣戲。",
        },
        {
          th: "เธออยู่เฉยๆ แต่ฉันไปพลาดรักเธอเอง ช่วยไม่ได้",
          rom: "thəə yùu chəəi-chəəi tɛ̀ɛ chǎn pai phlâat rák thəə eeng chûai mâi dâai",
          cn: "你就這樣待著，我卻自己不小心愛上你，沒辦法。",
        },
        {
          th: "เธอมีรอยยิ้มอันตรายที่ได้มาจากกรรมพันธุ์",
          rom: "thəə mii raawy yím an-dtà-raai thîi dâai maa jàak gam-má-phan",
          cn: "你有危險的笑容，是遺傳來的。",
        },
        {
          th: "ยิ้มทีโลกละลาย ไอ้ฉันก็ดันไม่ทันระวัง",
          rom: "yím thii lôok lá-laai âi chǎn gôr dan mâi than rá-wang",
          cn: "一笑就讓世界融化，而我偏偏沒來得及提防。",
        },
        {
          th: "ฉันพลาดไปหลงรักเธอกลางคืนก็นอนละเมอ",
          rom: "chǎn phlâat pai lǒng rák thəə glaang khuʉn gôr naawn lá-məə",
          cn: "我不小心愛上你，夜裡睡覺也夢囈。",
        },
        {
          th: "ถึงคราวซวยแล้วสิเรา",
          rom: "thʉ̌ng khraao suai lɛ́ɛw sì rao",
          cn: "這下輪到我們倒楣了。",
        },
        {
          th: "ถ้าสำหรับพี่หนูยังเด็ก ไม่รู้เข้าใจในรักหรือยัง",
          rom: "thâa sǎm-ràp phîi nǔu yang dék mâi rúu khâo-jai nai rák rʉ̌ʉ yang",
          cn: "如果對你來說我還小，不知道懂不懂愛。",
        },
        {
          th: "กลัวว่ารักแล้วจะเจ็บ ไม่อยากให้ความสัมพันธ์เราพัง",
          rom: "glua wâa rák lɛ́ɛw jà jèp mâi yàak hâi khwaam-sǎm-phan rao phang",
          cn: "怕愛了會痛，不想讓我們的關係破裂。",
        },
        {
          th: "เธอทำให้วุ่นวายหมดทั้งตัวและหัวใจ",
          rom: "thəə tham hâi wûn-waai mòt tháng tua lɛ́ hǔa-jai",
          cn: "你讓我全身和心都亂了。",
        },
        {
          th: "ฉันไม่เคยเป็นแบบนี้เลย",
          rom: "chǎn mâi khoei pen bɛ̀ɛp níi loei",
          cn: "我從來沒有這樣過。",
        },
      ],
    },
  ];



export { SONG_LYRICS };
