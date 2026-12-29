import type { Dictionary } from './dictionary';

/**
 * Taiwan: written register with Taiwan vocabulary (隱私權, 帳號, 電子郵件, 什麼),
 * written separately from the Hong Kong copy, not converted. Draft pending native review.
 */
export const zhHantTW: Dictionary = {
  site: {
    name: 'Split Bills',
    tagline: '誰欠誰，為什麼。',
    description:
      'Split Bills: 記下聚餐、票券和旅行的共同開銷。每筆餘額都列出背後的支出與還款紀錄。',
    developer: 'Andrew Sze-To',
    supportEmail: 'support@splitbillsapp.com',
  },
  nav: {
    home: '首頁',
    privacy: '隱私',
    skipToContent: '跳到主要內容',
    language: '語言',
  },
  footer: {
    privacy: '隱私權政策',
    deleteAccount: '刪除帳號',
    madeBy: '由 {developer} 製作。',
  },
  legal: {
    privacy: {
      description: 'Split Bills 在你手機上儲存什麼、登入後會儲存什麼，以及如何刪除。',
    },
    deleteAccount: {
      description: '如何刪除 Split Bills 帳號：在 App 內，或用電子郵件。',
    },
    englishOnly: '此頁目前僅提供英文版。',
  },
  store: {
    comingSoon: '即將登陸 Google Play',
    getIt: '前往 Google Play 下載',
  },
  notFound: {
    heading: '這裡什麼都沒有。',
    body: '你打開的頁面不存在，或已經移走了。',
    home: '回到首頁',
  },
  landing: {
    how: '如何分帳',
    features: '功能',
    privacyLabel: '隱私',
    trySplit: '試試分帳',
    intro: ['帳算清楚。'],
    highlight: '感情不打折。',
    lede: '從朋友聚餐到出國旅行，誰先墊了錢、誰還欠多少，一目了然。',
    explore: '探索功能',
    trust: ['免註冊', '無廣告'],
    alt: 'Split Bills 首頁與餘額',
    ticket: '小明欠你',
    price: 'NT$300',
    band: ['朋友聚餐', '週末旅行', '日常借還款'],
    demo: ['一筆帳，', '大家輕鬆分。'],
    people: '人數',
    minus: '減少一人',
    plus: '增加一人',
    names: ['你的分攤金額', '小明', '怡君', '阿哲', '小美', '阿凱'],
    error: '請輸入 0 至 999,999 之間的整數。',
    scenarios: [
      {
        label: '聚餐',
        title: '披薩聚餐',
        hint: '這餐你先付？調整金額和人數，看看每個朋友該還你多少。',
        unit: '總額（台幣）',
        currency: 'NT$',
        amount: 1200,
        count: 4,
        result: '你可以收回',
      },
      {
        label: '日本旅行',
        title: '新幹線車票',
        hint: '你先幫大家買了車票？用日圓分帳，和新台幣分開計算。',
        unit: '總額（日圓）',
        currency: '¥',
        amount: 39000,
        count: 3,
        result: '你可以收回',
      },
      {
        label: '借還款',
        title: '借錢給小明',
        hint: '借錢給小明？輸入金額，記下這筆借款。',
        unit: '總額（台幣）',
        currency: 'NT$',
        amount: 500,
        count: 2,
        loan: true,
        result: '小明欠你',
      },
    ],
    tour: '探索 Split Bills',
    slides: [
      {
        label: '分帳',
        title: '想怎麼分，就怎麼分。',
        body: '平均分攤、依比例、依份數，或直接指定金額。好幾個人先墊錢，也能算清楚。',
        alt: '分帳畫面',
      },
      {
        label: '借還款',
        title: '兩個人的帳，也記得清楚。',
        body: '不用建立群組，就能記下和朋友之間的借款。',
        alt: '借還款畫面',
      },
      {
        label: '餘額',
        title: '這筆帳怎麼算的？',
        body: '點開餘額，就能依幣別查看每筆支出和還款紀錄。',
        alt: '餘額畫面',
      },
      {
        label: '提醒',
        title: '輕鬆提醒，不怕尷尬。',
        body: '用自己的語氣編輯訊息，什麼時候傳、透過哪個 App 傳，都由你決定。',
        alt: '提醒畫面',
      },
      {
        label: '行事曆',
        title: '上次聚餐是哪一天？',
        body: '打開行事曆，按日期找出那天的消費紀錄。',
        alt: '行事曆畫面',
      },
    ],
    privacy: {
      heading: '你的帳目，由你做主。',
      body: '帳目儲存在你的手機裡，需要備份時再登入就好。 無廣告、無追蹤，也不會讀取聯絡人。',
      link: '閱讀隱私權政策（英文）',
    },
  },
  home: {
    lede: '記下聚餐、票券和旅行的共同開銷。每筆餘額都列出背後的支出與還款紀錄。',
    reassurance: '不需帳號。沒有廣告。',
    hero: {
      label: '一筆餘額，以及背後的紀錄',
      screenAlt:
        'Split Bills 中 Priya 的餘額：欠你 HK$520.00，你欠 ¥11,000，下方是產生這筆餘額的三筆支出',
      records: [
        {
          title: '演唱會門票',
          amount: 'HK$1,560.00',
          outcome: 'Priya 欠你 HK$520.00',
          direction: 'owedToYou',
        },
        {
          title: '新幹線車票',
          amount: '¥39,000',
          outcome: '你欠 Priya ¥13,000',
          direction: 'youOwe',
        },
        {
          title: '東京拉麵',
          amount: '¥6,000',
          outcome: 'Priya 欠你 ¥2,000',
          direction: 'owedToYou',
        },
      ],
    },
    features: {
      heading: '從記下欠款，到收到還款',
      screenAlt: '新增支出：選了四個人，底欄是 HK$900.00，平均分攤，由你付款',
      items: [
        {
          id: 'split',
          title: '一筆欠款，或一群人分帳',
          body: '記下與一個人的欠款，或依平均、百分比、份數或指定金額分帳。支援多人付款，各種幣別的餘額分開計算。',
        },
        {
          id: 'settle',
          title: '輕鬆記錄還款',
          body: '全額和今天的日期都已填好。收到款項後，就能記錄還款。',
        },
        {
          id: 'nudge',
          title: '用你自己的話提醒',
          body: '編輯提醒訊息，自行決定何時、透過哪個 App 傳送。App 不會替你聯絡任何人。',
        },
      ],
    },
    privacy: {
      heading: '存在手機，備份由你決定。',
      body: '不需帳號就能使用。想備份時再登入。沒有廣告、分析或追蹤，也不讀取聯絡人。',
      link: '閱讀隱私權政策',
    },
    cta: {
      heading: '記下來，不用全靠記憶。',
    },
  },
};
