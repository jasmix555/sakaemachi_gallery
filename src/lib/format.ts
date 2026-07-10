export const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

// Sample shipping rules (no real backend): free over ¥5,000, else flat ¥600.
export const SHIPPING_FREE_OVER = 5000;
export const SHIPPING_FEE = 600;
export const shippingFor = (subtotal: number) =>
  subtotal === 0 || subtotal >= SHIPPING_FREE_OVER ? 0 : SHIPPING_FEE;

// ── Coupons (frontend demo — no real backend validation) ───────────────────
export const COUPONS: Record<string, { label: string; apply: (subtotal: number) => number }> = {
  WELCOME10: { label: "初回ご注文 10%OFF", apply: (s) => Math.floor(s * 0.1) },
  KOBE500: { label: "500円OFF", apply: () => 500 },
  SOUGO1000: { label: "5,000円以上のご注文で 1,000円OFF", apply: (s) => (s >= 5000 ? 1000 : 0) },
};

// Returns discount amount (0 if unknown / not applicable), capped at subtotal.
export function couponDiscount(code: string, subtotal: number): number {
  const c = COUPONS[code.trim().toUpperCase()];
  if (!c) return 0;
  return Math.min(c.apply(subtotal), subtotal);
}

// ── Card helpers (frontend only — never send raw PANs anywhere real) ────────
// Luhn checksum: catches typos/invalid numbers before a real gateway would.
export function luhnValid(num: string): boolean {
  const d = num.replace(/\D/g, "");
  if (d.length < 13) return false;
  let sum = 0;
  let alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = +d[i];
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

export function cardBrand(num: string): string {
  const d = num.replace(/\D/g, "");
  if (/^4/.test(d)) return "Visa";
  if (/^5[1-5]/.test(d) || /^2[2-7]/.test(d)) return "Mastercard";
  if (/^3[47]/.test(d)) return "Amex";
  if (/^35/.test(d)) return "JCB";
  return "";
}

// Group digits into blocks of 4 (Amex 4-6-5), max 16 digits (Amex 15).
export function formatCardNumber(value: string): string {
  const amex = /^3[47]/.test(value.replace(/\D/g, ""));
  const d = value.replace(/\D/g, "").slice(0, amex ? 15 : 16);
  const groups = amex ? [4, 6, 5] : [4, 4, 4, 4];
  const out: string[] = [];
  let i = 0;
  for (const g of groups) {
    if (i >= d.length) break;
    out.push(d.slice(i, i + g));
    i += g;
  }
  return out.join(" ");
}

// True if a "YYYY-MM" value (from <input type="month">) is not in the past.
export function expiryValid(value: string, now: Date): boolean {
  const m = /^(\d{4})-(\d{2})$/.exec(value.trim());
  if (!m) return false;
  const year = +m[1];
  const month = +m[2];
  if (month < 1 || month > 12) return false;
  const end = new Date(year, month, 0); // last day of that month
  return end >= new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// Current month as "YYYY-MM" — use as the `min` on the expiry picker.
export function currentMonth(now: Date): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}
