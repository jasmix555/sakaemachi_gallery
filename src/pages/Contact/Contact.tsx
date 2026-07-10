"use client";

import { useState } from "react";
import { FaPhone, FaRegClock, FaLocationDot, FaLine } from "react-icons/fa6";
import PageHead from "@/components/PageHead";
import Seo from "@/components/Seo";
import Button from "@/components/Button";
import { store } from "@/data/businesses";
import styles from "./Contact.module.scss";

const telHref = `tel:${store.location.tel.replace(/[^0-9+]/g, "")}`;

const topics = ["商品について", "ギフト・のしについて", "ご来店・ご予約", "その他"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", tel: "", email: "", topic: topics[0], message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!form.name.trim()) err.name = "お名前を入力してください。";
    if (!form.tel.trim() && !form.email.trim())
      err.contact = "電話番号かメールアドレスのいずれかを入力してください。";
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))
      err.email = "メールアドレスの形式をご確認ください。";
    if (!form.message.trim()) err.message = "お問い合わせ内容を入力してください。";
    setErrors(err);
    if (Object.keys(err).length === 0) {
      setSent(true);
      window.scrollTo(0, 0);
    }
  };

  return (
    <>
      <Seo title="お問い合わせ" description="栄町食品店へのお問い合わせ・ご相談はこちら。お電話・LINE・フォームで承ります。" />
      <PageHead title="お問い合わせ" en="CONTACT" sub={store.contactNote} />

      <div className={styles.page}>
        {sent ? (
          <div className={styles.done}>
            <div className={styles.done__mark} aria-hidden="true">✓</div>
            <h2 className={styles.done__title}>お問い合わせを受け付けました</h2>
            <p className={styles.done__msg}>
              内容を確認のうえ、担当者よりご連絡いたします。<br />
              ありがとうございました。
            </p>
            <Button to="/" variant="primary">
              トップへ戻る
            </Button>
          </div>
        ) : (
          <div className={styles.layout}>
            <form className={styles.form} onSubmit={submit} noValidate>
              <label className={styles.field}>
                <span className={styles.label}>
                  お名前<span className={styles.req}>必須</span>
                </span>
                <input className={styles.input} value={form.name} onChange={set("name")} autoComplete="name" />
                {errors.name && <span className={styles.error}>{errors.name}</span>}
              </label>

              <label className={styles.field}>
                <span className={styles.label}>電話番号</span>
                <input className={styles.input} type="tel" value={form.tel} onChange={set("tel")} inputMode="tel" autoComplete="tel" />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>メールアドレス</span>
                <input className={styles.input} type="email" value={form.email} onChange={set("email")} inputMode="email" autoComplete="email" />
                {errors.email && <span className={styles.error}>{errors.email}</span>}
              </label>

              {errors.contact && <span className={styles.error}>{errors.contact}</span>}

              <label className={styles.field}>
                <span className={styles.label}>お問い合わせ種別</span>
                <select className={styles.select} value={form.topic} onChange={set("topic")}>
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span className={styles.label}>
                  お問い合わせ内容<span className={styles.req}>必須</span>
                </span>
                <textarea className={styles.textarea} rows={5} value={form.message} onChange={set("message")} />
                {errors.message && <span className={styles.error}>{errors.message}</span>}
              </label>

              <Button type="submit" variant="primary" full>
                送信する
              </Button>
            </form>

            <aside className={styles.side}>
              <h2 className={styles.side__title}>お電話でのお問い合わせ</h2>
              <a href={telHref} className={styles.side__tel}>
                <FaPhone aria-hidden="true" />
                {store.location.tel}
              </a>
              <a
                href={store.line}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.side__line}
              >
                <FaLine aria-hidden="true" />
                LINEで相談する
              </a>
              <p className={styles.side__row}>
                <FaRegClock aria-hidden="true" />
                <span>
                  営業時間 {store.location.hours}
                  <br />
                  {store.location.closed}
                </span>
              </p>
              <p className={styles.side__row}>
                <FaLocationDot aria-hidden="true" />
                <span>{store.location.address}</span>
              </p>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
