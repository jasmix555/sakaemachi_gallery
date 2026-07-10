"use client";

import { useState } from "react";
import {
  FaCheck,
  FaLock,
  FaMoneyBillWave,
  FaBuildingColumns,
  FaRegCreditCard,
} from "react-icons/fa6";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import { useCart } from "@/context/CartContext";
import {
  yen,
  shippingFor,
  couponDiscount,
  luhnValid,
  cardBrand,
  formatCardNumber,
  expiryValid,
  currentMonth,
} from "@/lib/format";
import styles from "./Checkout.module.scss";

type Step = "form" | "confirm" | "done";

const CARD_PAYMENT = "クレジットカード";

interface Form {
  name: string;
  kana: string;
  tel: string;
  email: string;
  postal: string;
  address: string;
  delivery: string;
  payment: string;
  note: string;
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

const empty: Form = {
  name: "",
  kana: "",
  tel: "",
  email: "",
  postal: "",
  address: "",
  delivery: "",
  payment: "代金引換",
  note: "",
  cardName: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
};

const payments: { label: string; icon: ReactNode }[] = [
  { label: "代金引換", icon: <FaMoneyBillWave /> },
  { label: "銀行振込", icon: <FaBuildingColumns /> },
  { label: CARD_PAYMENT, icon: <FaRegCreditCard /> },
];

const steps: { key: Step | "cart"; label: string }[] = [
  { key: "cart", label: "カート確認" },
  { key: "form", label: "お客様情報" },
  { key: "confirm", label: "注文確認" },
  { key: "done", label: "完了" },
];

export default function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderNo, setOrderNo] = useState("");

  // Coupon
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState(""); // applied code
  const [couponMsg, setCouponMsg] = useState("");

  const isCard = form.payment === CARD_PAYMENT;
  const discount = coupon ? couponDiscount(coupon, subtotal) : 0;
  const shipping = shippingFor(subtotal);
  const total = Math.max(0, subtotal + shipping - discount);
  const activeIndex = steps.findIndex((s) => s.key === (step === "done" ? "done" : step)) ;

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (couponDiscount(code, subtotal) > 0) {
      setCoupon(code);
      setCouponMsg("");
    } else {
      // Known code that doesn't meet conditions vs. unknown code — both fail here.
      setCoupon("");
      setCouponMsg("このクーポンはご利用いただけません。");
    }
  };

  const removeCoupon = () => {
    setCoupon("");
    setCouponInput("");
    setCouponMsg("");
  };

  // Guard: empty cart (unless we've just completed an order)
  if (lines.length === 0 && step !== "done") {
    return (
      <div className={styles.guard}>
        <p className={styles.guard__title}>カートが空です</p>
        <Button to="/products" variant="primary">
          商品を見る
        </Button>
      </div>
    );
  }

  // Clear a field's error as soon as the user edits it.
  const clearErr = (k: keyof Form) =>
    setErrors((prev) => (prev[k] ? { ...prev, [k]: "" } : prev));

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    clearErr(k);
  };

  // Card fields format as you type.
  const setCardNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, cardNumber: formatCardNumber(e.target.value) }));
    clearErr("cardNumber");
  };
  const setCardCvc = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, cardCvc: e.target.value.replace(/\D/g, "").slice(0, 4) }));
    clearErr("cardCvc");
  };

  const validate = () => {
    const err: Record<string, string> = {};
    if (!form.name.trim()) err.name = "お名前を入力してください。";
    if (!form.tel.trim()) err.tel = "電話番号を入力してください。";
    else if (!/^[0-9-]{8,}$/.test(form.tel.trim())) err.tel = "電話番号の形式をご確認ください。";
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))
      err.email = "メールアドレスの形式をご確認ください。";
    if (!form.postal.trim()) err.postal = "郵便番号を入力してください。";
    if (!form.address.trim()) err.address = "ご住所を入力してください。";

    if (isCard) {
      if (!form.cardName.trim()) err.cardName = "カード名義を入力してください。";
      if (!luhnValid(form.cardNumber)) err.cardNumber = "カード番号をご確認ください。";
      if (!expiryValid(form.cardExpiry, new Date())) err.cardExpiry = "有効期限をご確認ください。";
      if (!/^\d{3,4}$/.test(form.cardCvc)) err.cardCvc = "セキュリティコードをご確認ください。";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const toConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStep("confirm");
      window.scrollTo(0, 0);
    }
  };

  const placeOrder = () => {
    setOrderNo(`YZ-${Date.now().toString().slice(-8)}`);
    clear();
    setStep("done");
    window.scrollTo(0, 0);
  };

  return (
    <div className={styles.page}>
      {/* Step indicator */}
      <ol className={styles.steps} aria-label="ご注文の進行状況">
        {steps.map((s, i) => (
          <li
            key={s.key}
            className={`${styles.steps__item} ${
              i < activeIndex ? styles.isDone : i === activeIndex ? styles.isCurrent : ""
            }`}
          >
            <span className={styles.steps__num}>
              {i < activeIndex ? <FaCheck /> : i + 1}
            </span>
            <span className={styles.steps__label}>{s.label}</span>
          </li>
        ))}
      </ol>

      {step === "form" && (
        <form className={styles.form} onSubmit={toConfirm} noValidate>
          <h1 className={styles.heading}>お客様情報の入力</h1>

          <Field label="お名前" required error={errors.name}>
            <input className={styles.input} value={form.name} onChange={set("name")} autoComplete="name" />
          </Field>
          <Field label="フリガナ">
            <input className={styles.input} value={form.kana} onChange={set("kana")} />
          </Field>
          <Field label="電話番号" required error={errors.tel}>
            <input className={styles.input} type="tel" value={form.tel} onChange={set("tel")} autoComplete="tel" inputMode="tel" />
          </Field>
          <Field label="メールアドレス" error={errors.email}>
            <input className={styles.input} type="email" value={form.email} onChange={set("email")} autoComplete="email" inputMode="email" />
          </Field>
          <Field label="郵便番号" required error={errors.postal}>
            <input className={styles.input} value={form.postal} onChange={set("postal")} autoComplete="postal-code" inputMode="numeric" placeholder="000-0000" />
          </Field>
          <Field label="ご住所" required error={errors.address}>
            <input className={styles.input} value={form.address} onChange={set("address")} autoComplete="street-address" />
          </Field>
          <Field label="配送希望日">
            <input className={styles.input} type="date" value={form.delivery} onChange={set("delivery")} />
          </Field>

          <fieldset className={styles.pay}>
            <legend className={styles.label}>お支払い方法</legend>
            {payments.map((p) => (
              <label key={p.label} className={styles.pay__option}>
                <input
                  type="radio"
                  name="payment"
                  value={p.label}
                  checked={form.payment === p.label}
                  onChange={set("payment")}
                />
                <span className={styles.pay__icon} aria-hidden="true">
                  {p.icon}
                </span>
                <span>{p.label}</span>
              </label>
            ))}

            {isCard && (
              <div className={styles.card}>
                <div className={styles.card__head}>
                  <FaLock aria-hidden="true" />
                  <span>カード情報を安全に入力してください</span>
                </div>

                <label className={styles.card__block}>
                  <span className={styles.card__label}>カード番号</span>
                  <span className={styles.card__numberWrap}>
                    <input
                      className={styles.input}
                      value={form.cardNumber}
                      onChange={setCardNumber}
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="1234 5678 9012 3456"
                      aria-label="カード番号"
                    />
                    {cardBrand(form.cardNumber) && (
                      <span className={styles.card__brand}>{cardBrand(form.cardNumber)}</span>
                    )}
                  </span>
                  {errors.cardNumber && <span className={styles.error}>{errors.cardNumber}</span>}
                </label>

                <div className={styles.card__row}>
                  <label className={styles.card__block}>
                    <span className={styles.card__label}>有効期限</span>
                    <input
                      className={styles.input}
                      type="month"
                      value={form.cardExpiry}
                      onChange={set("cardExpiry")}
                      min={currentMonth(new Date())}
                      autoComplete="cc-exp"
                      aria-label="有効期限"
                    />
                    {errors.cardExpiry && <span className={styles.error}>{errors.cardExpiry}</span>}
                  </label>
                  <label className={styles.card__block}>
                    <span className={styles.card__label}>セキュリティコード</span>
                    <input
                      className={styles.input}
                      value={form.cardCvc}
                      onChange={setCardCvc}
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="CVC"
                      aria-label="セキュリティコード"
                    />
                    {errors.cardCvc && <span className={styles.error}>{errors.cardCvc}</span>}
                  </label>
                </div>

                <label className={styles.card__block}>
                  <span className={styles.card__label}>カード名義</span>
                  <input
                    className={styles.input}
                    value={form.cardName}
                    onChange={set("cardName")}
                    autoComplete="cc-name"
                    placeholder="TARO YAMADA"
                    aria-label="カード名義"
                  />
                  {errors.cardName && <span className={styles.error}>{errors.cardName}</span>}
                </label>

                <p className={styles.card__note}>
                  ※ デモ環境です。実際の決済は行われず、カード情報は送信・保存されません。
                </p>
              </div>
            )}
          </fieldset>

          <Field label="備考・ご要望">
            <textarea className={styles.textarea} rows={3} value={form.note} onChange={set("note")} />
          </Field>

          <div className={styles.formActions}>
            <Button type="submit" variant="primary" full>
              注文内容の確認へ進む
            </Button>
            <Button to="/cart" variant="ghost">
              カートに戻る
            </Button>
          </div>
        </form>
      )}

      {step === "confirm" && (
        <div className={styles.confirm}>
          <h1 className={styles.heading}>ご注文内容の確認</h1>

          <section className={styles.block}>
            <h2 className={styles.block__title}>お届け先</h2>
            <dl className={styles.review}>
              <Row k="お名前" v={`${form.name}${form.kana ? `（${form.kana}）` : ""}`} />
              <Row k="電話番号" v={form.tel} />
              {form.email && <Row k="メール" v={form.email} />}
              <Row k="ご住所" v={`〒${form.postal} ${form.address}`} />
              {form.delivery && <Row k="配送希望日" v={form.delivery} />}
              <Row
                k="お支払い"
                v={
                  isCard
                    ? `${form.payment}（${cardBrand(form.cardNumber) || "カード"} 末尾 ${form.cardNumber.replace(/\D/g, "").slice(-4)}）`
                    : form.payment
                }
              />
              {form.note && <Row k="備考" v={form.note} />}
            </dl>
          </section>

          <section className={styles.block}>
            <h2 className={styles.block__title}>ご注文の商品</h2>
            <ul className={styles.items}>
              {lines.map(({ product, qty, lineTotal }) => (
                <li key={product.slug} className={styles.items__row}>
                  <img src={product.image} alt="" className={styles.items__img} />
                  <span className={styles.items__name}>
                    {product.name}
                    <span className={styles.items__qty}>× {qty}</span>
                  </span>
                  <span className={styles.items__total}>{yen(lineTotal)}</span>
                </li>
              ))}
            </ul>
            {/* Coupon */}
            <div className={styles.coupon}>
              {coupon ? (
                <div className={styles.coupon__applied}>
                  <span>
                    <FaCheck aria-hidden="true" /> クーポン「{coupon}」を適用中
                  </span>
                  <button type="button" className={styles.coupon__remove} onClick={removeCoupon}>
                    削除
                  </button>
                </div>
              ) : (
                <>
                  <div className={styles.coupon__row}>
                    <input
                      className={styles.input}
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="クーポンコード"
                      aria-label="クーポンコード"
                    />
                    <Button variant="outline" onClick={applyCoupon}>
                      適用
                    </Button>
                  </div>
                  {couponMsg && <span className={styles.error}>{couponMsg}</span>}
                </>
              )}
            </div>

            <dl className={styles.totals}>
              <div><dt>小計</dt><dd>{yen(subtotal)}</dd></div>
              <div><dt>送料</dt><dd>{shipping === 0 ? "無料" : yen(shipping)}</dd></div>
              {discount > 0 && (
                <div className={styles.totals__discount}>
                  <dt>クーポン割引</dt>
                  <dd>-{yen(discount)}</dd>
                </div>
              )}
              <div className={styles.totals__grand}><dt>合計</dt><dd>{yen(total)}</dd></div>
            </dl>
          </section>

          <div className={styles.confirm__actions}>
            <Button variant="outline" onClick={() => { setStep("form"); window.scrollTo(0, 0); }}>
              修正する
            </Button>
            <Button variant="primary" onClick={placeOrder}>
              注文を確定する
            </Button>
          </div>
        </div>
      )}

      {step === "done" && (
        <div className={styles.done}>
          <div className={styles.done__mark} aria-hidden="true">✓</div>
          <h1 className={styles.done__title}>ご注文ありがとうございました</h1>
          <p className={styles.done__no}>注文番号：{orderNo}</p>
          <p className={styles.done__msg}>
            ご入力のご連絡先に確認のご連絡をいたします。<br />
            ご不明な点はお気軽にお問い合わせください。
          </p>
          <div className={styles.done__actions}>
            <Button to="/" variant="primary">トップへ戻る</Button>
            <Button to="/products" variant="outline">買い物を続ける</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>
        {label}
        {required && <span className={styles.req}>必須</span>}
      </span>
      {children}
      {error && <span className={styles.error}>{error}</span>}
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className={styles.review__row}>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
