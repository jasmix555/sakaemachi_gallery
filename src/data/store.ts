// Store profile — name, story, location, contact.
import { images } from "./images";

export const store = {
  name: "栄町食品店",
  nameReading: "SAKAEMACHI GROCERY, KOBE",
  tagline: "神戸で出会う、兵庫の味。",
  catchcopy: "神戸・栄町の小さな食品店から、六甲・淡路・丹波の作り手の恵みをお届けします。",
  established: "創業 昭和三十七年",
  heroImage: images.hero,
  storeImage: images.store,
  story: [
    "神戸・栄町の一角で、三代にわたり食材を扱ってきました。六甲の山、淡路の海、丹波の畑。兵庫の作り手が育てた恵みを、目利きして棚に並べています。一つひとつに、顔の見える手仕事があります。",
    "売っているのは商品であり、同時にこの土地の暮らしそのものです。旬のものを、いちばん良い状態で。神戸のお客さまにも、遠方の方にも、兵庫の味をお届けします。",
  ],
  location: {
    address: "〒650-0023 兵庫県神戸市中央区栄町通1丁目2-10 読売神戸ビル",
    access: "地下鉄海岸線 旧居留地・大丸前駅より徒歩3分 / JR・阪神 元町駅より徒歩6分",
    hours: "10:00 – 19:00",
    closed: "水曜定休（祝日の場合は営業）",
    tel: "078-331-2871",
    // Clean address for Google Maps search (no 〒/postal). Edit to fine-tune the pin.
    mapQuery: "兵庫県神戸市中央区栄町通1丁目2-10 読売神戸ビル",
  },
  // Contact channels (sample values — replace with the shop's real ones).
  email: "info@sakaemachi-grocery.jp",
  line: "https://line.me/R/ti/p/@sakaemachi", // LINE公式アカウント
  owner: "森本 和彦", // 運営責任者
  contactNote: "ご贈答・お取り寄せ・のしのご相談も承ります。お気軽にお問い合わせください。",
};
