// Shared data types for the store.

export type CategoryKey = "food" | "drink" | "seasonal" | "gift";

export interface Product {
  slug: string;
  name: string;
  category: CategoryKey;
  price: number;
  image: string;
  shortDesc: string;
  description: string;
  ingredients: string;
  producer: string;
  seasonalNote?: string;
  available: boolean;
  popular?: boolean;
  badges?: string[]; // 季節限定 / NEW / ギフト etc.
  tags?: string[]; // extra search keywords
}

export interface NewsItem {
  id: string;
  date: string; // YYYY.MM.DD
  category: "お知らせ" | "新商品" | "季節";
  title: string;
  body: string;
}
