// ponytail: one self-check for the money/card logic. Run: npx tsx src/lib/format.test.ts
import assert from "node:assert";
import {
  couponDiscount,
  luhnValid,
  cardBrand,
  formatCardNumber,
  expiryValid,
  currentMonth,
} from "./format";

// Coupons
assert.equal(couponDiscount("WELCOME10", 3000), 300);
assert.equal(couponDiscount("kobe500", 3000), 500); // case-insensitive
assert.equal(couponDiscount("SOUGO1000", 4999), 0); // condition not met
assert.equal(couponDiscount("SOUGO1000", 5000), 1000);
assert.equal(couponDiscount("NOPE", 3000), 0);
assert.equal(couponDiscount("KOBE500", 200), 200); // capped at subtotal

// Luhn
assert.equal(luhnValid("4242 4242 4242 4242"), true); // Stripe test Visa
assert.equal(luhnValid("4111 1111 1111 1111"), true);
assert.equal(luhnValid("1234 5678 9012 3456"), false);

// Brand
assert.equal(cardBrand("4242424242424242"), "Visa");
assert.equal(cardBrand("5555555555554444"), "Mastercard");
assert.equal(cardBrand("378282246310005"), "Amex");

// Formatting
assert.equal(formatCardNumber("4242424242424242"), "4242 4242 4242 4242");
assert.equal(formatCardNumber("378282246310005"), "3782 822463 10005"); // Amex 4-6-5

// Expiry validity (fixed "now" = 2026-07-08), value is "YYYY-MM" from <input type="month">
const now = new Date(2026, 6, 8);
assert.equal(currentMonth(now), "2026-07");
assert.equal(expiryValid("2026-07", now), true); // current month still valid
assert.equal(expiryValid("2026-06", now), false); // past
assert.equal(expiryValid("2030-13", now), false); // impossible month
assert.equal(expiryValid("2030-12", now), true);

console.log("ok");
