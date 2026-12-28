/**
 * 本機預覽用資料（僅在尚未設定正式 GAS_WEB_APP_URL 時啟用）
 * 正式環境請透過 GAS + Google Sheets 的 WORD_BANK / SURNAMES / CARDS / TEMPLATES / KNOWLEDGE 載入。
 * 低年級草稿、注音、例句與知識小卡於正式建表後均標記為 PENDING_REVIEW 供教師審核。
 */

export const DEMO_CARDS = [
  {
    cardId: 'card-01',
    cardName: '三羊開泰',
    subtitle: '經典紅金剪紙風',
    thumbnailUrl: './assets/cards/thumbnails/card-01.svg',
    backgroundUrl: './assets/cards/backgrounds/card-01.svg',
    textAreaConfig: { x: 0.095, y: 0.145, w: 0.48, h: 0.60 },
    fontConfig: {
      paletteMode: 'LIGHT_PAPER',
      greetingSize: 44,
      bodySize: 34,
      minFontSize: 22,
      lineHeight: 1.85,
      letterSpacing: 2,
      align: 'left',
      textColor: '#302723',
      accentColor: '#A5232C',
      signatureX: 0.56,
      signatureY: 0.785,
      signatureSize: 34,
      dateText: '2027 丁未羊年',
      dateX: 0.56,
      dateY: 0.845,
      dateSize: 23,
      showSeal: true,
      sealX: 0.135,
      sealY: 0.815,
      sealText: '龍安\n寄福'
    }
  },
  {
    cardId: 'card-02',
    cardName: '墨韻迎春',
    subtitle: '水墨宣紙風',
    thumbnailUrl: './assets/cards/thumbnails/card-02.svg',
    backgroundUrl: './assets/cards/backgrounds/card-02.svg',
    textAreaConfig: { x: 0.09, y: 0.155, w: 0.50, h: 0.58 },
    fontConfig: {
      paletteMode: 'LIGHT_PAPER',
      greetingSize: 44,
      bodySize: 34,
      minFontSize: 22,
      lineHeight: 1.85,
      letterSpacing: 2,
      align: 'left',
      textColor: '#302723',
      accentColor: '#A5232C',
      signatureX: 0.58,
      signatureY: 0.78,
      signatureSize: 34,
      dateText: '2027 丁未羊年',
      dateX: 0.58,
      dateY: 0.84,
      dateSize: 23,
      showSeal: true,
      sealX: 0.13,
      sealY: 0.815,
      sealText: '龍安\n寄福'
    }
  },
  {
    cardId: 'card-03',
    cardName: '羊羊得意',
    subtitle: '童趣羊年插畫風',
    thumbnailUrl: './assets/cards/thumbnails/card-03.svg',
    backgroundUrl: './assets/cards/backgrounds/card-03.svg',
    textAreaConfig: { x: 0.085, y: 0.135, w: 0.49, h: 0.61 },
    fontConfig: {
      paletteMode: 'LIGHT_PAPER',
      greetingSize: 44,
      bodySize: 34,
      minFontSize: 22,
      lineHeight: 1.85,
      letterSpacing: 2,
      align: 'left',
      textColor: '#302723',
      accentColor: '#A5232C',
      signatureX: 0.56,
      signatureY: 0.79,
      signatureSize: 34,
      dateText: '2027 丁未羊年',
      dateX: 0.56,
      dateY: 0.85,
      dateSize: 23,
      showSeal: true,
      sealX: 0.125,
      sealY: 0.82,
      sealText: '龍安\n寄福'
    }
  },
  {
    cardId: 'card-04',
    cardName: '金羊納福',
    subtitle: '墨綠燙金精品風',
    thumbnailUrl: './assets/cards/thumbnails/card-04.svg',
    backgroundUrl: './assets/cards/backgrounds/card-04.svg',
    textAreaConfig: { x: 0.095, y: 0.16, w: 0.50, h: 0.58 },
    fontConfig: {
      paletteMode: 'DARK_GOLD',
      greetingSize: 44,
      bodySize: 34,
      minFontSize: 22,
      lineHeight: 1.85,
      letterSpacing: 2,
      align: 'left',
      textColor: '#F7EFDF',
      accentColor: '#EAD5A8',
      signatureX: 0.58,
      signatureY: 0.785,
      signatureSize: 34,
      dateText: '2027 丁未羊年',
      dateX: 0.58,
      dateY: 0.845,
      dateSize: 23,
      showSeal: true,
      sealX: 0.135,
      sealY: 0.815,
      sealText: '龍安\n寄福'
    }
  },
  {
    cardId: 'card-05',
    cardName: '歲歲平安',
    subtitle: '台灣復古年節風',
    thumbnailUrl: './assets/cards/thumbnails/card-05.svg',
    backgroundUrl: './assets/cards/backgrounds/card-05.svg',
    textAreaConfig: { x: 0.10, y: 0.155, w: 0.47, h: 0.58 },
    fontConfig: {
      paletteMode: 'LIGHT_PAPER',
      greetingSize: 43,
      bodySize: 33,
      minFontSize: 22,
      lineHeight: 1.82,
      letterSpacing: 1.8,
      align: 'left',
      textColor: '#302723',
      accentColor: '#243F36',
      signatureX: 0.56,
      signatureY: 0.78,
      signatureSize: 33,
      dateText: '2027 丁未羊年',
      dateX: 0.56,
      dateY: 0.84,
      dateSize: 22,
      showSeal: true,
      sealX: 0.14,
      sealY: 0.81,
      sealText: '龍安\n寄福'
    }
  },
  {
    cardId: 'card-06',
    cardName: '春日有羊',
    subtitle: '現代極簡中式風',
    thumbnailUrl: './assets/cards/thumbnails/card-06.svg',
    backgroundUrl: './assets/cards/backgrounds/card-06.svg',
    textAreaConfig: { x: 0.085, y: 0.175, w: 0.50, h: 0.56 },
    fontConfig: {
      paletteMode: 'LIGHT_PAPER',
      greetingSize: 44,
      bodySize: 34,
      minFontSize: 22,
      lineHeight: 1.85,
      letterSpacing: 2,
      align: 'left',
      textColor: '#302723',
      accentColor: '#A5232C',
      signatureX: 0.57,
      signatureY: 0.785,
      signatureSize: 34,
      dateText: '2027 丁未羊年',
      dateX: 0.57,
      dateY: 0.845,
      dateSize: 23,
      showSeal: true,
      sealX: 0.125,
      sealY: 0.815,
      sealText: '龍安\n寄福'
    }
  }
];

export const DEMO_TEMPLATES = [
  {
    templateId: 'TPL-L-T-01',
    level: 'LOW',
    target: 'TEACHER',
    title: '暖心入門款',
    greetingPattern: '{surname}老師，您好：',
    templateContent: '謝謝老師照顧我。\n祝您{slot1}、{slot2}！\n{custom}',
    closingPattern: '學生 {studentName} 敬賀',
    customMaxLength: 15,
    slotConfig: [
      { key: 'slot1', label: '羊年賀詞', slotTypes: ['ZODIAC_IDIOM', 'IDIOM_4'], categories: ['羊年限定賀詞', '新春通用祝福'], maxChars: 4 },
      { key: 'slot2', label: '平安健康', slotTypes: ['IDIOM_4'], categories: ['健康平安', '吉祥如意'], maxChars: 4 }
    ]
  },
  {
    templateId: 'TPL-L-C-01',
    level: 'LOW',
    target: 'CLASSMATE',
    title: '快樂好朋友款',
    greetingPattern: '{surname}同學，您好：',
    templateContent: '新年快樂！謝謝你跟我一起玩。\n祝你{slot1}、{slot2}！\n{custom}',
    closingPattern: '你的同學 {studentName} 敬賀',
    customMaxLength: 15,
    slotConfig: [
      { key: 'slot1', label: '羊年賀詞', slotTypes: ['ZODIAC_IDIOM', 'IDIOM_4'], categories: ['羊年限定賀詞', '新春通用祝福'], maxChars: 4 },
      { key: 'slot2', label: '快樂祝福', slotTypes: ['IDIOM_4'], categories: ['健康平安', '同儕友情', '學業進步'], maxChars: 4 }
    ]
  },
  {
    templateId: 'TPL-M-T-01',
    level: 'MID',
    target: 'TEACHER',
    title: '感恩春風款',
    greetingPattern: '{surname}老師，您好：',
    templateContent: '謝謝您這一年來的教導與陪伴。\n祝福您{slot1}、{slot2}、{slot3}。\n{custom}',
    closingPattern: '學生 {studentName} 敬賀',
    customMaxLength: 25,
    slotConfig: [
      { key: 'slot1', label: '羊年賀詞', slotTypes: ['ZODIAC_IDIOM'], categories: ['羊年限定賀詞'], maxChars: 4 },
      { key: 'slot2', label: '師長祝福', slotTypes: ['IDIOM_4'], categories: ['師長祝福', '感謝語句'], maxChars: 4 },
      { key: 'slot3', label: '健康平安', slotTypes: ['IDIOM_4'], categories: ['健康平安', '吉祥如意'], maxChars: 4 }
    ]
  },
  {
    templateId: 'TPL-M-C-01',
    level: 'MID',
    target: 'CLASSMATE',
    title: '校園同樂款',
    greetingPattern: '{surname}同學，您好：',
    templateContent: '謝謝你陪伴我度過快樂的校園生活。\n祝福你{slot1}、{slot2}、{slot3}。\n{custom}',
    closingPattern: '你的同學 {studentName} 敬賀',
    customMaxLength: 25,
    slotConfig: [
      { key: 'slot1', label: '羊年賀詞', slotTypes: ['ZODIAC_IDIOM'], categories: ['羊年限定賀詞'], maxChars: 4 },
      { key: 'slot2', label: '學業進步', slotTypes: ['IDIOM_4', 'COUPLET_8'], categories: ['學業進步', '新春通用祝福'], maxChars: 8 },
      { key: 'slot3', label: '友情健康', slotTypes: ['IDIOM_4'], categories: ['同儕友情', '健康平安', '吉祥如意'], maxChars: 4 }
    ]
  },
  {
    templateId: 'TPL-H-T-01',
    level: 'HIGH',
    target: 'TEACHER',
    title: '典雅謝師款',
    greetingPattern: '{surname}老師，您好：',
    templateContent: '感謝您這一年來的悉心指導。\n敬祝您{slot1}、{slot2}、{slot3}、{slot4}。\n{custom}',
    closingPattern: '學生 {studentName} 敬上',
    customMaxLength: 45,
    slotConfig: [
      { key: 'slot1', label: '羊年吉祥', slotTypes: ['ZODIAC_IDIOM'], categories: ['羊年限定賀詞'], maxChars: 4 },
      { key: 'slot2', label: '感恩師澤', slotTypes: ['IDIOM_4', 'COUPLET_8'], categories: ['師長祝福', '感謝語句'], maxChars: 9 },
      { key: 'slot3', label: '健康順心', slotTypes: ['IDIOM_4'], categories: ['健康平安'], maxChars: 4 },
      { key: 'slot4', label: '吉祥前程', slotTypes: ['IDIOM_4'], categories: ['吉祥如意', '前程發展'], maxChars: 4 }
    ]
  },
  {
    templateId: 'TPL-H-T-02',
    level: 'HIGH',
    target: 'TEACHER',
    title: '新春書信款',
    greetingPattern: '{surname}老師，您好：',
    templateContent: '冬去春來，感謝您的鼓勵與陪伴。\n祝您{slot1}、{slot2}，天天{slot3}。\n{custom}',
    closingPattern: '學生 {studentName} 敬賀',
    customMaxLength: 45,
    slotConfig: [
      { key: 'slot1', label: '迎春賀詞', slotTypes: ['IDIOM_4', 'ZODIAC_IDIOM'], categories: ['新春通用祝福', '羊年限定賀詞'], maxChars: 4 },
      { key: 'slot2', label: '師澤成語', slotTypes: ['COUPLET_8', 'IDIOM_4'], categories: ['師長祝福', '感謝語句'], maxChars: 9 },
      { key: 'slot3', label: '生活祝福', slotTypes: ['IDIOM_4'], categories: ['健康平安', '吉祥如意'], maxChars: 4 }
    ]
  },
  {
    templateId: 'TPL-H-C-01',
    level: 'HIGH',
    target: 'CLASSMATE',
    title: '並肩追夢款',
    greetingPattern: '{surname}同學，您好：',
    templateContent: '謝謝你一直以來的鼓勵與陪伴！\n祝福你{slot1}、{slot2}、{slot3}、{slot4}。\n{custom}',
    closingPattern: '你的好友 {studentName} 敬賀',
    customMaxLength: 45,
    slotConfig: [
      { key: 'slot1', label: '羊年賀詞', slotTypes: ['ZODIAC_IDIOM'], categories: ['羊年限定賀詞'], maxChars: 4 },
      { key: 'slot2', label: '八字箴言', slotTypes: ['COUPLET_8'], categories: ['學業進步', '同儕友情', '前程發展'], maxChars: 9 },
      { key: 'slot3', label: '迎春祝福', slotTypes: ['IDIOM_4'], categories: ['新春通用祝福', '健康平安'], maxChars: 4 },
      { key: 'slot4', label: '吉祥心願', slotTypes: ['IDIOM_4'], categories: ['吉祥如意', '前程發展'], maxChars: 4 }
    ]
  },
  {
    templateId: 'TPL-H-C-02',
    level: 'HIGH',
    target: 'CLASSMATE',
    title: '友誼長存款',
    greetingPattern: '{surname}同學，您好：',
    templateContent: '很高興能和你成為好夥伴！\n願我們{slot1}，也祝你{slot2}、{slot3}。\n{custom}',
    closingPattern: '你的同學 {studentName} 敬賀',
    customMaxLength: 45,
    slotConfig: [
      { key: 'slot1', label: '友情期許', slotTypes: ['COUPLET_8', 'IDIOM_4'], categories: ['同儕友情'], maxChars: 9 },
      { key: 'slot2', label: '羊年祝福', slotTypes: ['ZODIAC_IDIOM'], categories: ['羊年限定賀詞'], maxChars: 4 },
      { key: 'slot3', label: '新春順遂', slotTypes: ['IDIOM_4'], categories: ['新春通用祝福', '吉祥如意', '健康平安'], maxChars: 4 }
    ]
  }
];

export const DEMO_WORD_BANK = [
  // 羊年限定賀詞（通用，含諧音）
  { id: 'WB-Y-01', word: '三羊開泰', category: '羊年限定賀詞', level: 'ALL', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄙㄢ ㄧㄤˊ ㄎㄞ ㄊㄞˋ', meaning: '「羊」和「陽」讀音一樣，代表冬天過去、春天來到，好運接連出現。', usage: '最經典的羊年拜年語，老師與同學皆適用。', example: '祝大家在 2027 年三羊開泰，好運旺旺來。', homophone: '三陽開泰' },
  { id: 'WB-Y-02', word: '喜氣羊羊', category: '羊年限定賀詞', level: 'ALL', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄒㄧˇ ㄑㄧˋ ㄧㄤˊ ㄧㄤˊ', meaning: '「羊」和「洋」諧音，形容充滿歡喜快樂的新年氣氛。', usage: '氣氛輕鬆喜氣，適合送給老師與同學。', example: '新的一年，願我們全班都喜氣羊羊、笑聲不斷。', homophone: '喜氣洋洋' },
  { id: 'WB-Y-03', word: '羊羊得意', category: '羊年限定賀詞', level: 'ALL', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄧㄤˊ ㄧㄤˊ ㄉㄜˊ ㄧˋ', meaning: '「羊」和「洋」諧音，祝福做事順順利利、充滿成就感。', usage: '本活動主題賀詞，師生皆適用。', example: '祝你新學期羊羊得意，每天都有好表現。', homophone: '洋洋得意' },
  { id: 'WB-Y-04', word: '吉羊如意', category: '羊年限定賀詞', level: 'ALL', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄐㄧˊ ㄧㄤˊ ㄖㄨˊ ㄧˋ', meaning: '「羊」和「祥」諧音，代表一切吉祥順心、符合心願。', usage: '萬用羊年賀詞，端莊親切。', example: '敬祝老師吉羊如意，生活處處順心。', homophone: '吉祥如意' },
  { id: 'WB-Y-05', word: '羊年大吉', category: '羊年限定賀詞', level: 'LOW,MID', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄧㄤˊ ㄋㄧㄢˊ ㄉㄚˋ ㄐㄧˊ', meaning: '祝福你在羊年一整年都大吉大利、平平安安。', usage: '簡短直白，最適合低年級使用。', example: '老師好，祝您羊年大吉、天天開心！', homophone: '' },
  { id: 'WB-Y-06', word: '羊光燦爛', category: '羊年限定賀詞', level: 'ALL', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄧㄤˊ ㄍㄨㄤ ㄘㄢˋ ㄌㄢˋ', meaning: '「羊」和「陽」諧音，祝福每一天都像陽光一樣明亮溫暖。', usage: '溫暖充滿希望，師生皆宜。', example: '願你的新一年羊光燦爛，充滿歡笑。', homophone: '陽光燦爛' },
  { id: 'WB-Y-07', word: '咩夢成真', category: '羊年限定賀詞', level: 'LOW,MID,HIGH', target: 'CLASSMATE', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄇㄧㄝ ㄇㄥˋ ㄔㄥˊ ㄓㄣ', meaning: '用小羊叫聲「咩」諧音「美」，可愛地祝福美夢成真。', usage: '俏皮活潑，特別適合同學之間。', example: '祝你羊年咩夢成真，願望都實現！', homophone: '美夢成真' },
  { id: 'WB-Y-08', word: '羊帆起航', category: '羊年限定賀詞', level: 'MID,HIGH', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄧㄤˊ ㄈㄢˊ ㄑㄧˇ ㄏㄤˊ', meaning: '「羊」和「揚」諧音，像船升起風帆，勇敢出發迎接新挑戰。', usage: '適合鼓勵升年級或開始新目標的人。', example: '新的一年，祝你羊帆起航，朝夢想前進。', homophone: '揚帆起航' },
  { id: 'WB-Y-09', word: '才華羊溢', category: '羊年限定賀詞', level: 'MID,HIGH', target: 'CLASSMATE', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄘㄞˊ ㄏㄨㄚˊ ㄧㄤˊ ㄧˋ', meaning: '「羊」和「洋」諧音，讚美與祝福對方才華滿滿、很有創意。', usage: '適合稱讚喜歡畫畫、音樂或運動的同學。', example: '祝你今年才華羊溢，在才藝表演大放異彩。', homophone: '才華洋溢' },
  { id: 'WB-Y-10', word: '神采飛羊', category: '羊年限定賀詞', level: 'MID,HIGH', target: 'TEACHER', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄕㄣˊ ㄘㄞˇ ㄈㄟ ㄧㄤˊ', meaning: '「羊」和「揚」諧音，祝福精神飽滿、每天充滿活力與光彩。', usage: '適合祝福辛勤教學的師長。', example: '敬祝老師新的一年神采飛羊，活力滿滿。', homophone: '神采飛揚' },
  { id: 'WB-Y-11', word: '金羊納福', category: '羊年限定賀詞', level: 'MID,HIGH', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄐㄧㄣ ㄧㄤˊ ㄋㄚˋ ㄈㄨˊ', meaning: '把滿滿的福氣和好運通通迎進新的一年。', usage: '喜氣莊重，卡片與春聯皆常用。', example: '祝您金羊納福，闔家平安喜樂。', homophone: '' },
  { id: 'WB-Y-12', word: '羊樣都好', category: '羊年限定賀詞', level: 'LOW,MID', target: 'BOTH', slotType: 'ZODIAC_IDIOM', charCount: 4, zhuyin: 'ㄧㄤˊ ㄧㄤˋ ㄉㄡ ㄏㄠˇ', meaning: '「羊」和「樣」諧音，祝福學習、健康與生活每一樣都很好。', usage: '親切好懂，低中年級非常適合。', example: '祝你新的一年羊樣都好、天天開心！', homophone: '樣樣都好' },

  // 新春通用／吉祥如意／健康平安（含低年級草稿）
  { id: 'WB-G-01', word: '新春愉快', category: '新春通用祝福', level: 'ALL', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄒㄧㄣ ㄔㄨㄣ ㄩˊ ㄎㄨㄞˋ', meaning: '祝福新的一年春天裡心情愉快、事事順心。', usage: '最通用的新年問候。', example: '祝老師新春愉快，假期充實又開心。', homophone: '' },
  { id: 'WB-G-02', word: '迎春接福', category: '新春通用祝福', level: 'LOW,MID,HIGH', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄧㄥˊ ㄔㄨㄣ ㄐㄧㄝ ㄈㄨˊ', meaning: '迎接春天的來到，同時接住滿滿的好福氣。', usage: '適合過年賀卡與拜年問候。', example: '全家貼上春聯，一起迎春接福。', homophone: '' },
  { id: 'WB-G-03', word: '恭賀新禧', category: '新春通用祝福', level: 'MID,HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄍㄨㄥ ㄏㄜˋ ㄒㄧㄣ ㄒㄧˇ', meaning: '恭敬地祝賀新年到來，充滿喜氣與新希望。', usage: '較莊重禮貌，適合寫給師長。', example: '恭賀新禧！祝老師新的一年健康順遂。', homophone: '' },
  { id: 'WB-G-04', word: '平安喜樂', category: '健康平安', level: 'ALL', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄆㄧㄥˊ ㄢ ㄒㄧˇ ㄌㄜˋ', meaning: '平平安安，每一天都充滿歡喜與快樂。', usage: '溫暖真誠，老師與同學皆適用。', example: '祝福老師平安喜樂，每天笑口常開。', homophone: '' },
  { id: 'WB-G-05', word: '身體健康', category: '健康平安', level: 'LOW,MID,HIGH', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄕㄣ ㄊㄧˇ ㄐㄧㄢˋ ㄎㄤ', meaning: '祝福身體強壯、有精神，不容易生病。', usage: '最貼近日常生活的祝福語。', example: '祝老師身體健康，每天都有好精神。', homophone: '' },
  { id: 'WB-G-06', word: '笑口常開', category: '健康平安', level: 'ALL', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄒㄧㄠˋ ㄎㄡˇ ㄔㄤˊ ㄎㄞ', meaning: '每天都保持好心情，臉上常常掛著笑容。', usage: '活潑溫暖，師生皆宜。', example: '希望你新的一年笑口常開，煩惱都飛走。', homophone: '' },
  { id: 'WB-G-07', word: '四季平安', category: '健康平安', level: 'LOW,MID,HIGH', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄙˋ ㄐㄧˋ ㄆㄧㄥˊ ㄢ', meaning: '春夏秋冬一年四季都平平安安、順順利利。', usage: '簡短莊重，全年適用。', example: '祝老師與家人四季平安、萬事順心。', homophone: '' },
  { id: 'WB-G-08', word: '吉祥如意', category: '吉祥如意', level: 'ALL', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄐㄧˊ ㄒㄧㄤˊ ㄖㄨˊ ㄧˋ', meaning: '樣樣事情都很吉利，也能照著希望達成。', usage: '經典萬用賀詞。', example: '祝您新年吉祥如意，好運連連。', homophone: '' },
  { id: 'WB-G-09', word: '心想事成', category: '吉祥如意', level: 'LOW,MID,HIGH', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄒㄧㄣ ㄒㄧㄤˇ ㄕˋ ㄔㄥˊ', meaning: '心裡希望達成的好事情都能順利實現。', usage: '師生皆適用的暖心祝福。', example: '祝你心想事成，新年願望全部實現！', homophone: '' },
  { id: 'WB-G-10', word: '順心如意', category: '吉祥如意', level: 'MID,HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄕㄨㄣˋ ㄒㄧㄣ ㄖㄨˊ ㄧˋ', meaning: '生活和工作上每件事都能順利又符合心意。', usage: '溫和有禮，適合師長。', example: '祝老師新學期教課順心如意。', homophone: '' },
  { id: 'WB-G-11', word: '闔家安康', category: '健康平安', level: 'MID,HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄏㄜˊ ㄐㄧㄚ ㄢ ㄎㄤ', meaning: '祝福老師和全家人身體都健康、生活平安。', usage: '過年向師長問候家庭非常得體。', example: '敬祝老師闔家安康，團圓愉快。', homophone: '' },
  { id: 'WB-G-12', word: '元氣滿滿', category: '健康平安', level: 'LOW,MID', target: 'BOTH', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄩㄢˊ ㄑㄧˋ ㄇㄢˇ ㄇㄢˇ', meaning: '每天都精神很好、充滿活力，不會覺得累。', usage: '親切有朝氣，師生皆宜。', example: '祝老師每天元氣滿滿，開開心心！', homophone: '' },
  { id: 'WB-G-13', word: '萬事勝意', category: '吉祥如意', level: 'HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄨㄢˋ ㄕˋ ㄕㄥˋ ㄧˋ', meaning: '每一件事的結果都比原本預想的還要更好。', usage: '優雅祝福，高年級寫給師長更添文采。', example: '願老師在新的一年萬事勝意、歲月靜好。', homophone: '' },
  { id: 'WB-G-14', word: '身心康泰', category: '健康平安', level: 'HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄕㄣ ㄒㄧㄣ ㄎㄤ ㄊㄞˋ', meaning: '身體與心情都健康安穩、平安舒暢。', usage: '較典雅的書信祝福語。', example: '敬祝老師身心康泰，教學愉快。', homophone: '' },

  // 師長祝福與感謝語句
  { id: 'WB-T-01', word: '春風化雨', category: '師長祝福', level: 'MID,HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄔㄨㄣ ㄈㄥ ㄏㄨㄚˋ ㄩˇ', meaning: '像春天的風和細雨一樣溫柔地滋潤，形容老師很有耐心地教導我們。', usage: '專用於感謝老師的成語。', example: '謝謝老師春風化雨的教導，讓我愛上閱讀。', homophone: '' },
  { id: 'WB-T-02', word: '桃李滿門', category: '師長祝福', level: 'MID,HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄊㄠˊ ㄌㄧˇ ㄇㄢˇ ㄇㄣˊ', meaning: '桃子和李子比喻學生，形容老師教導出許多優秀的學生。', usage: '專用於師長，切勿用在同學賀卡。', example: '祝老師桃李滿門，每位學生都平安成長。', homophone: '' },
  { id: 'WB-T-03', word: '循循善誘', category: '師長祝福', level: 'MID,HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄒㄩㄣˊ ㄒㄩㄣˊ ㄕㄢˋ ㄧㄡˋ', meaning: '有步驟、有耐心地一步步引導學生把知識學會。', usage: '讚美與感謝老師的教學耐心。', example: '感謝老師循循善誘，幫我解開數學難題。', homophone: '' },
  { id: 'WB-T-04', word: '誨人不倦', category: '師長祝福', level: 'MID,HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄏㄨㄟˋ ㄖㄣˊ ㄅㄨˋ ㄐㄩㄢˋ', meaning: '教導學生一直都很有耐心，不會覺得疲煩。', usage: '適合向導師或科任老師致謝。', example: '老師總是誨人不倦，一遍又一遍提醒我們。', homophone: '' },
  { id: 'WB-T-05', word: '銘記於心', category: '感謝語句', level: 'MID,HIGH', target: 'TEACHER', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄇㄧㄥˊ ㄐㄧˋ ㄩˊ ㄒㄧㄣ', meaning: '把老師的教導和關心永遠記在心裡面。', usage: '表達深厚感恩心情。', example: '老師鼓勵我的話，我會一直銘記於心。', homophone: '' },
  { id: 'WB-T-06', word: '春風化雨，桃李迎春', category: '師長祝福', level: 'MID,HIGH', target: 'TEACHER', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄔㄨㄣ ㄈㄥ ㄏㄨㄚˋ ㄩˇ ㄊㄠˊ ㄌㄧˇ ㄧㄥˊ ㄔㄨㄣ', meaning: '感謝老師溫柔的教導，學生也像春天花朵般迎向新年。', usage: '高年級新年專用八字對句。', example: '敬祝老師春風化雨，桃李迎春。', homophone: '' },
  { id: 'WB-T-07', word: '師恩如春，銘記於心', category: '感謝語句', level: 'MID,HIGH', target: 'TEACHER', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄕ ㄣ ㄖㄨˊ ㄔㄨㄣ ㄇㄧㄥˊ ㄐㄧˋ ㄩˊ ㄒㄧㄣ', meaning: '老師的恩情像春陽一樣溫暖，學生永遠記在心裡。', usage: '適合謝師賀卡核心句。', example: '謝謝老師一整年的照顧，師恩如春，銘記於心。', homophone: '' },
  { id: 'WB-T-08', word: '杏壇春暖，教澤永懷', category: '師長祝福', level: 'HIGH', target: 'TEACHER', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄒㄧㄥˋ ㄊㄢˊ ㄔㄨㄣ ㄋㄨㄢˇ ㄐㄧㄠˋ ㄗㄜˊ ㄩㄥˇ ㄏㄨㄞˊ', meaning: '祝福教育校園充滿溫暖，學生永遠感謝老師深遠的教導。', usage: '高年級典雅謝師對句。', example: '謹以小卡敬祝老師杏壇春暖，教澤永懷。', homophone: '' },
  { id: 'WB-T-09', word: '薪火相傳，春意盎然', category: '師長祝福', level: 'HIGH', target: 'TEACHER', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄒㄧㄣ ㄏㄨㄛˇ ㄒㄧㄤ ㄔㄨㄢˊ ㄔㄨㄣ ㄧˋ ㄤˋ ㄖㄢˊ', meaning: '感謝老師把知識和智慧傳遞給我們，讓教室充滿活力。', usage: '高年級新年賀卡專用對句。', example: '祝福老師新的一年薪火相傳，春意盎然。', homophone: '' },

  // 同儕學業進步與友情
  { id: 'WB-C-01', word: '學業進步', category: '學業進步', level: 'ALL', target: 'CLASSMATE', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄒㄩㄝˊ ㄧㄝˋ ㄐㄧㄣˋ ㄅㄨˋ', meaning: '學校的功課和學習表現一天比一天更進步。', usage: '專適合同學朋友，切勿用在老師身上。', example: '祝你新學期學業進步，讀書越來越順手。', homophone: '' },
  { id: 'WB-C-02', word: '快樂成長', category: '同儕友情', level: 'LOW,MID', target: 'CLASSMATE', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄎㄨㄞˋ ㄌㄜˋ ㄔㄥˊ ㄓㄤˇ', meaning: '開開心心長大，每天都過得健康愉快。', usage: '低中年級同學互祝非常親切。', example: '祝你新年快樂成長，每天都開心上學！', homophone: '' },
  { id: 'WB-C-03', word: '友誼長存', category: '同儕友情', level: 'MID,HIGH', target: 'CLASSMATE', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄧㄡˇ ㄧˋ ㄔㄤˊ ㄘㄨㄣˊ', meaning: '好朋友之間的情誼能長長久久一直延續下去。', usage: '最適合寫給好朋友與同學。', example: '謝謝你借我橡皮擦，祝我們友誼長存。', homophone: '' },
  { id: 'WB-C-04', word: '天天進步', category: '學業進步', level: 'LOW,MID', target: 'CLASSMATE', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄊㄧㄢ ㄊㄧㄢ ㄐㄧㄣˋ ㄅㄨˋ', meaning: '每一天都比昨天學會更多新本領。', usage: '語意簡單好懂，低年級也容易理解。', example: '我們一起努力，新的一年天天進步！', homophone: '' },
  { id: 'WB-C-05', word: '前程似錦', category: '前程發展', level: 'HIGH', target: 'CLASSMATE', slotType: 'IDIOM_4', charCount: 4, zhuyin: 'ㄑㄧㄢˊ ㄔㄥˊ ㄙˋ ㄐㄧㄣˇ', meaning: '未來的道路像錦繡布匹一樣美麗光彩。', usage: '高年級互相鼓勵非常適合。', example: '祝你未來前程似錦，勇敢朝夢想前進。', homophone: '' },
  { id: 'WB-C-06', word: '熱愛閱讀，書中冒險', category: '學業進步', level: 'MID,HIGH', target: 'CLASSMATE', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄖㄜˋ ㄞˋ ㄩㄝˋ ㄉㄨˊ ㄕㄨ ㄓㄨㄥ ㄇㄠˋ ㄒㄧㄢˇ', meaning: '每天喜歡看書，在精彩的故事世界裡快樂探索。', usage: '來自原始平輩八字箴言，健康正向。', example: '祝你新學期熱愛閱讀，書中冒險！', homophone: '' },
  { id: 'WB-C-07', word: '充滿信心，勇敢發言', category: '學業進步', level: 'MID', target: 'CLASSMATE', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄔㄨㄥ ㄇㄢˇ ㄒㄧㄣˋ ㄒㄧㄣ ㄩㄥˇ ㄍㄢˇ ㄈㄚ ㄧㄢˊ', meaning: '做每件事都有自信，上課勇敢舉手分享想法。', usage: '鼓勵內向同學非常溫暖。', example: '新的一年，祝福你充滿信心，勇敢發言。', homophone: '' },
  { id: 'WB-C-08', word: '永遠好友，下課同樂', category: '同儕友情', level: 'MID,HIGH', target: 'CLASSMATE', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄩㄥˇ ㄩㄢˇ ㄏㄠˇ ㄧㄡˇ ㄒㄧㄚˋ ㄎㄜˋ ㄊㄨㄥˊ ㄌㄜˋ', meaning: '我們一直是好朋友，下課時一起玩遊戲分享快樂。', usage: '貼近校園日常的友情祝福。', example: '祝我們永遠好友，下課同樂！', homophone: '' },
  { id: 'WB-C-09', word: '找對方法，事半功倍', category: '學業進步', level: 'HIGH', target: 'CLASSMATE', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄓㄠˇ ㄉㄨㄟˋ ㄈㄤ ㄈㄚˇ ㄕˋ ㄅㄢˋ ㄍㄨㄥ ㄅㄟˋ', meaning: '找到適合自己的讀書技巧，用更聰明的方法獲得更好成果。', usage: '高年級學業鼓勵佳句。', example: '祝你新學期找對方法，事半功倍！', homophone: '' },
  { id: 'WB-C-10', word: '努力回報，汗水結果', category: '前程發展', level: 'HIGH', target: 'CLASSMATE', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄋㄨˇ ㄌㄧˋ ㄏㄨㄟˊ ㄅㄠˋ ㄏㄢˋ ㄕㄨㄟˇ ㄐㄧㄝˊ ㄍㄨㄛˇ', meaning: '每一次認真練習都會有收穫，付出化為甜美果實。', usage: '適合鼓勵校隊或認真努力的同學。', example: '相信你一定做得到，努力回報，汗水結果！', homophone: '' },
  { id: 'WB-C-11', word: '無懼挑戰，遇見更好', category: '前程發展', level: 'HIGH', target: 'CLASSMATE', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄨˊ ㄐㄩˋ ㄊㄧㄠˇ ㄓㄢˋ ㄩˋ ㄐㄧㄢˋ ㄍㄥˋ ㄏㄠˇ', meaning: '勇敢面對新的挑戰，在新的一年遇見更好的自己。', usage: '正向成長鼓勵句。', example: '新的一年，願你無懼挑戰，遇見更好！', homophone: '' },
  { id: 'WB-C-12', word: '無論何處，友誼不散', category: '同儕友情', level: 'HIGH', target: 'CLASSMATE', slotType: 'COUPLET_8', charCount: 8, zhuyin: 'ㄨˊ ㄌㄨㄣˋ ㄏㄜˊ ㄔㄨˋ ㄧㄡˇ ㄧˋ ㄅㄨˋ ㄙㄢˋ', meaning: '不管未來分班或畢業去哪裡，好朋友的心永遠相連。', usage: '特別適合五、六年級好友互贈。', example: '快要升上新階段了，祝我們無論何處，友誼不散。', homophone: '' }
];

// 自由書寫參考靈感句（取自平輩白話題庫中正向校園語句）
export const DEMO_CUSTOM_PROMPTS = {
  TEACHER: [
    '謝謝您每天用心教我們！',
    '我會繼續認真上課與閱讀。',
    '祝您寒假愉快、好好休息！'
  ],
  CLASSMATE: [
    '謝謝你當我的好朋友！',
    '希望下學期繼續一起玩！',
    '祝福你每天都有好心情！'
  ]
};

// 台灣百大姓氏（保留原表 100 筆排序＋補註筆畫/注音/異體字）＋ 常見複姓
const SURNAME_RAW = [
  ['陳', 'ㄔㄣˊ', 11, 'TOP10'], ['林', 'ㄌㄧㄣˊ', 8, 'TOP10'], ['黃', 'ㄏㄨㄤˊ', 12, 'TOP10'], ['張', 'ㄓㄤ', 11, 'TOP10'], ['李', 'ㄌㄧˇ', 7, 'TOP10'],
  ['王', 'ㄨㄤˊ', 4, 'TOP10'], ['吳', 'ㄨˊ', 7, 'TOP10'], ['劉', 'ㄌㄧㄡˊ', 15, 'TOP10'], ['蔡', 'ㄘㄞˋ', 15, 'TOP10'], ['楊', 'ㄧㄤˊ', 13, 'TOP10'],
  ['許', 'ㄒㄩˇ', 11, 'RANK11_50'], ['鄭', 'ㄓㄥˋ', 15, 'RANK11_50'], ['謝', 'ㄒㄧㄝˋ', 17, 'RANK11_50'], ['洪', 'ㄏㄨㄥˊ', 9, 'RANK11_50'], ['郭', 'ㄍㄨㄛ', 11, 'RANK11_50'],
  ['邱', 'ㄑㄧㄡ', 8, 'RANK11_50'], ['曾', 'ㄗㄥ', 12, 'RANK11_50'], ['廖', 'ㄌㄧㄠˋ', 14, 'RANK11_50'], ['賴', 'ㄌㄞˋ', 16, 'RANK11_50'], ['徐', 'ㄒㄩˊ', 10, 'RANK11_50'],
  ['周', 'ㄓㄡ', 8, 'RANK11_50'], ['葉', 'ㄧㄝˋ', 13, 'RANK11_50'], ['蘇', 'ㄙㄨ', 20, 'RANK11_50'], ['莊', 'ㄓㄨㄤ', 11, 'RANK11_50'], ['江', 'ㄐㄧㄤ', 6, 'RANK11_50'],
  ['呂', 'ㄌㄩˇ', 7, 'RANK11_50'], ['何', 'ㄏㄜˊ', 7, 'RANK11_50'], ['蕭', 'ㄒㄧㄠ', 16, 'RANK11_50'], ['羅', 'ㄌㄨㄛˊ', 19, 'RANK11_50'], ['高', 'ㄍㄠ', 10, 'RANK11_50'],
  ['潘', 'ㄆㄢ', 15, 'RANK11_50'], ['簡', 'ㄐㄧㄢˇ', 18, 'RANK11_50'], ['朱', 'ㄓㄨ', 6, 'RANK11_50'], ['鍾', 'ㄓㄨㄥ', 17, 'RANK11_50'], ['游', 'ㄧㄡˊ', 12, 'RANK11_50'],
  ['彭', 'ㄆㄥˊ', 12, 'RANK11_50'], ['詹', 'ㄓㄢ', 13, 'RANK11_50'], ['胡', 'ㄏㄨˊ', 9, 'RANK11_50'], ['施', 'ㄕ', 9, 'RANK11_50'], ['沈', 'ㄕㄣˇ', 7, 'RANK11_50'],
  ['余', 'ㄩˊ', 7, 'RANK11_50'], ['盧', 'ㄌㄨˊ', 16, 'RANK11_50'], ['梁', 'ㄌㄧㄤˊ', 11, 'RANK11_50'], ['趙', 'ㄓㄠˋ', 14, 'RANK11_50'], ['顏', 'ㄧㄢˊ', 18, 'RANK11_50'],
  ['柯', 'ㄎㄜ', 9, 'RANK11_50'], ['翁', 'ㄨㄥ', 10, 'RANK11_50'], ['魏', 'ㄨㄟˋ', 18, 'RANK11_50'], ['孫', 'ㄙㄨㄣ', 10, 'RANK11_50'], ['戴', 'ㄉㄞˋ', 17, 'RANK11_50'],
  ['范', 'ㄈㄢˋ', 9, 'RANK51_100'], ['方', 'ㄈㄤ', 4, 'RANK51_100'], ['宋', 'ㄙㄨㄥˋ', 7, 'RANK51_100'], ['鄧', 'ㄉㄥˋ', 15, 'RANK51_100'], ['杜', 'ㄉㄨˋ', 7, 'RANK51_100'],
  ['侯', 'ㄏㄡˊ', 9, 'RANK51_100'], ['傅', 'ㄈㄨˋ', 12, 'RANK51_100'], ['曹', 'ㄘㄠˊ', 11, 'RANK51_100'], ['薛', 'ㄒㄩㄝ', 17, 'RANK51_100'], ['阮', 'ㄖㄨㄢˇ', 7, 'RANK51_100'],
  ['丁', 'ㄉㄧㄥ', 2, 'RANK51_100'], ['卓', 'ㄓㄨㄛˊ', 8, 'RANK51_100'], ['馬', 'ㄇㄚˇ', 10, 'RANK51_100'], ['溫', 'ㄨㄣ', 13, 'RANK51_100'], ['董', 'ㄉㄨㄥˇ', 13, 'RANK51_100'],
  ['藍', 'ㄌㄢˊ', 18, 'RANK51_100'], ['古', 'ㄍㄨˇ', 5, 'RANK51_100'], ['石', 'ㄕˊ', 5, 'RANK51_100'], ['紀', 'ㄐㄧˋ', 9, 'RANK51_100'], ['唐', 'ㄊㄤˊ', 10, 'RANK51_100'],
  ['蔣', 'ㄐㄧㄤˇ', 15, 'RANK51_100'], ['姚', 'ㄧㄠˊ', 9, 'RANK51_100'], ['連', 'ㄌㄧㄢˊ', 11, 'RANK51_100'], ['歐', 'ㄡ', 15, 'RANK51_100'], ['馮', 'ㄈㄥˊ', 12, 'RANK51_100'],
  ['程', 'ㄔㄥˊ', 12, 'RANK51_100'], ['湯', 'ㄊㄤ', 12, 'RANK51_100'], ['田', 'ㄊㄧㄢˊ', 5, 'RANK51_100'], ['康', 'ㄎㄤ', 11, 'RANK51_100'], ['黄', 'ㄏㄨㄤˊ', 11, 'RANK51_100', '黃'],
  ['姜', 'ㄐㄧㄤ', 9, 'RANK51_100'], ['白', 'ㄅㄞˊ', 5, 'RANK51_100'], ['汪', 'ㄨㄤ', 7, 'RANK51_100'], ['尤', 'ㄧㄡˊ', 4, 'RANK51_100'], ['鄒', 'ㄗㄡ', 13, 'RANK51_100'],
  ['黎', 'ㄌㄧˊ', 15, 'RANK51_100'], ['巫', 'ㄨ', 7, 'RANK51_100'], ['鐘', 'ㄓㄨㄥ', 20, 'RANK51_100'], ['涂', 'ㄊㄨˊ', 10, 'RANK51_100'], ['龔', 'ㄍㄨㄥ', 22, 'RANK51_100'],
  ['嚴', 'ㄧㄢˊ', 20, 'RANK51_100'], ['韓', 'ㄏㄢˊ', 17, 'RANK51_100'], ['袁', 'ㄩㄢˊ', 10, 'RANK51_100'], ['金', 'ㄐㄧㄣ', 8, 'RANK51_100'], ['童', 'ㄊㄨㄥˊ', 12, 'RANK51_100'],
  ['陸', 'ㄌㄨˋ', 11, 'RANK51_100'], ['柳', 'ㄌㄧㄡˇ', 9, 'RANK51_100'], ['凃', 'ㄊㄨˊ', 9, 'RANK51_100', '涂'], ['夏', 'ㄒㄧㄚˋ', 10, 'RANK51_100'], ['邵', 'ㄕㄠˋ', 8, 'RANK51_100'],
  ['温', 'ㄨㄣ', 12, 'RANK51_100', '溫'],
  // 台灣常見複姓（補足原表缺口）
  ['歐陽', 'ㄡ ㄧㄤˊ', 15, 'COMPOUND'], ['司馬', 'ㄙ ㄇㄚˇ', 5, 'COMPOUND'], ['上官', 'ㄕㄤˋ ㄍㄨㄢ', 3, 'COMPOUND'],
  ['諸葛', 'ㄓㄨ ㄍㄜˇ', 16, 'COMPOUND'], ['張簡', 'ㄓㄤ ㄐㄧㄢˇ', 11, 'COMPOUND'], ['范姜', 'ㄈㄢˋ ㄐㄧㄤ', 9, 'COMPOUND'],
  ['周黃', 'ㄓㄡ ㄏㄨㄤˊ', 8, 'COMPOUND'], ['東方', 'ㄉㄨㄥ ㄈㄤ', 8, 'COMPOUND']
];

export const DEMO_SURNAMES = SURNAME_RAW.map(([surname, zhuyin, strokeCount, group, variantOf], idx) => ({
  id: `SN-${String(idx + 1).padStart(3, '0')}`,
  surname,
  zhuyin,
  strokeCount,
  group,
  isCompound: group === 'COMPOUND',
  variantOf: variantOf || '',
  common: idx < 20,
  sortOrder: idx + 1,
  enabled: true
}));

export const DEMO_KNOWLEDGE = [
  {
    id: 'KN-01',
    title: '為什麼 2027 年是「丁未羊年」？',
    content: '傳統農曆會把「天干（甲乙丙丁……）」和「地支（子丑寅卯……）」配對紀年，每六十年循環一次。2027 年農曆對應的天干是「丁」、地支是「未」，未對應的生肖就是「羊」，所以稱作丁未羊年！',
    factNote: '曆法知識（屬傳統紀年系統，農曆大年初一後正式進入丁未年）。',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-02',
    title: '「三陽開泰」和「三羊開泰」有什麼不同？',
    content: '原本的成語是「三陽開泰」，意思是指冬天慢慢過去、代表溫暖的陽氣漸漸變強，好運即將開始。到了羊年，大家用同音的「羊」字變成可愛的諧音賀詞「三羊開泰」，讀起來一樣吉利喔！',
    factNote: '語文典故：源自《易經》泰卦的象徵意涵。',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-03',
    title: '為什麼過年要貼春聯？',
    content: '以前人們會在門兩旁掛上寫著神仙名字的桃木板，稱為「桃符」，希望能保護家人平安。後來漸漸演變成在紅紙上寫吉祥句子，貼在門框上表達新年祝福與期許。',
    factNote: '文化演變：由古代桃符習俗逐步發展而來。',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-04',
    title: '為什麼新年常常使用紅色？',
    content: '在許多人的文化記憶裡，紅色象徵喜氣、溫暖、光明與好運。民間也流傳「年獸害怕紅色和聲響」的故事，讓過年穿新紅衣、掛紅燈籠更有熱鬧感。',
    factNote: '提醒：「年獸」屬於民間傳說故事，並非經過證實的歷史事件。',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-05',
    title: '紅包的由來與意義',
    content: '長輩包給晚輩的紅包叫做「壓歲錢」，傳說是希望能陪孩子平平安安度過一年，現在則代表長輩對孩子健康成長、快樂學習的祝福。',
    factNote: '習俗小提醒：心意與祝福比金額更重要。',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-06',
    title: '十二生肖的順序怎麼記？',
    content: '十二生肖依序是：鼠、牛、虎、兔、龍、蛇、馬、羊、猴、雞、狗、豬。2026 年是馬年，接著 2027 年就輪到羊年囉！',
    factNote: '關於「生肖比賽排名」屬於流傳已久的民間故事。',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-07',
    title: '過年說吉祥話的意義',
    content: '過年見面說「平安喜樂」、「新年快樂」，其實是在把溫暖的祝福送給對方，讓大家在新的一年開始時心情明亮、充滿力量。',
    factNote: '語文禮儀：開口先微笑、看對方眼睛更有禮貌！',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-08',
    title: '年節拜年小禮儀',
    content: '向長輩拜年時，可以雙手抱拳說聲「新年快樂」；寫賀卡或傳訊息時，稱謂要有禮貌，最後也別忘了加上自己的署名喔。',
    factNote: '生活禮儀：數位書信同樣需要稱謂與署名。',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-09',
    title: '不同對象要用不同的祝福語',
    content: '像是「春風化雨」、「桃李滿門」是用來感謝老師的；「學業進步」、「友誼長存」則適合同學。挑對詞語，對方會感受到你的用心！',
    factNote: '語文學習：認識對象關係是寫信的第一步。',
    imageUrl: './assets/knowledge/lantern.svg'
  },
  {
    id: 'KN-10',
    title: '新年賀卡的基本書信格式',
    content: '一張完整的賀卡通常有四個部分：① 稱謂（Ｘ老師，您好：）、② 正文祝福、③ 結尾敬語與署名（學生ＸＸ敬賀）、④ 日期。',
    factNote: '書信結構：記得寫上年份或日期，未來重看更有紀念意義。',
    imageUrl: './assets/knowledge/lantern.svg'
  }
];
