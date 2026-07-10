// Content for the trust / legal / help pages, rendered by pages/Info/InfoPage.
// SAMPLE text — the shop must review and complete these before going live.
import { store } from "./store";

export interface InfoBlock {
  heading?: string;
  paragraphs?: string[];
  rows?: [string, string][]; // definition table (label → value)
  qa?: { q: string; a: string }[];
}

export interface InfoPageData {
  slug: string;
  title: string;
  en: string;
  intro?: string;
  blocks: InfoBlock[];
}

const guide: InfoPageData = {
  slug: "guide",
  title: "ご利用ガイド",
  en: "SHOPPING GUIDE",
  intro: "お支払い・送料・配送・返品についてのご案内です。",
  blocks: [
    {
      heading: "お支払い方法",
      paragraphs: ["代金引換、銀行振込、クレジットカードがご利用いただけます。"],
    },
    {
      heading: "送料について",
      rows: [
        ["全国一律", "¥600（税込）"],
        ["送料無料", "¥5,000以上のお買い上げ"],
      ],
    },
    {
      heading: "配送について",
      paragraphs: [
        "ご注文確認後、3営業日以内に発送いたします。配送希望日はご注文時にご指定いただけます。",
        "生鮮品・季節商品は収穫状況により発送が前後する場合がございます。",
      ],
    },
    {
      heading: "のし・ラッピング",
      paragraphs: ["ご贈答用ののし・包装を無料で承ります。ご注文時の備考欄にご記入ください。"],
    },
    {
      heading: "返品・交換",
      paragraphs: [
        "食品の性質上、お客様のご都合による返品・交換はお受けできません。",
        "万が一、不良品・誤配送があった場合は、商品到着後7日以内にお問い合わせください。良品と交換、または返金いたします。",
      ],
    },
  ],
};

const faq: InfoPageData = {
  slug: "faq",
  title: "よくあるご質問",
  en: "FAQ",
  blocks: [
    {
      qa: [
        { q: "のしや贈答用の包装はできますか？", a: "はい、無料で承ります。ご注文時の備考欄にご希望をご記入ください。" },
        { q: "配送日は指定できますか？", a: "ご注文時に配送希望日をご指定いただけます。ただし生鮮・季節商品は前後する場合がございます。" },
        { q: "賞味期限はどのくらいですか？", a: "商品により異なります。各商品ページおよび同梱の表示をご確認ください。" },
        { q: "アレルギーが心配です。", a: "各商品ページに原材料を記載しています。詳しくはお問い合わせください。" },
        { q: "支払い方法は何がありますか？", a: "代金引換・銀行振込・クレジットカードがご利用いただけます。" },
        { q: "領収書は発行できますか？", a: "発行いたします。ご注文時の備考欄、またはお問い合わせよりご連絡ください。" },
      ],
    },
  ],
};

const privacy: InfoPageData = {
  slug: "privacy",
  title: "プライバシーポリシー",
  en: "PRIVACY POLICY",
  intro: "当店は、お客様の個人情報を適切に取り扱い、保護に努めます。",
  blocks: [
    {
      heading: "取得する情報",
      paragraphs: ["お名前、ご住所、電話番号、メールアドレスなど、ご注文・お問い合わせに必要な情報を取得します。"],
    },
    {
      heading: "利用目的",
      paragraphs: ["商品の発送、ご連絡、お問い合わせへの対応、および各種ご案内のために利用します。"],
    },
    {
      heading: "第三者への提供",
      paragraphs: ["法令に基づく場合、または配送等の業務委託に必要な場合を除き、第三者に提供することはありません。"],
    },
    {
      heading: "開示・訂正・お問い合わせ",
      paragraphs: [`個人情報の開示・訂正・削除のご請求は、${store.location.tel} またはお問い合わせフォームより承ります。`],
    },
  ],
};

const tokushoho: InfoPageData = {
  slug: "tokushoho",
  title: "特定商取引法に基づく表記",
  en: "LEGAL NOTICE",
  intro: "特定商取引法に基づき、以下のとおり表示します。",
  blocks: [
    {
      rows: [
        ["販売事業者", store.name],
        ["運営責任者", store.owner],
        ["所在地", store.location.address],
        ["電話番号", `${store.location.tel}（受付時間 ${store.location.hours}）`],
        ["メールアドレス", store.email],
        ["販売価格", "各商品ページに表示する金額（すべて税込）"],
        ["商品代金以外の必要料金", "送料、銀行振込手数料"],
        ["お支払い方法", "代金引換 / 銀行振込 / クレジットカード"],
        ["お支払い時期", "ご注文時、または商品お届け時"],
        ["引渡し時期", "ご注文確認後、3営業日以内に発送"],
        ["返品・交換", "食品のため、お客様都合による返品はお受けできません。不良品は到着後7日以内にご連絡ください。"],
      ],
    },
  ],
};

export const infoPages: Record<string, InfoPageData> = {
  guide,
  faq,
  privacy,
  tokushoho,
};
