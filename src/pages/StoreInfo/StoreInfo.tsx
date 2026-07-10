"use client";

import type { ReactNode } from "react";
import {
  FaStore,
  FaLocationDot,
  FaPhone,
  FaRegClock,
  FaRegCalendarXmark,
} from "react-icons/fa6";
import PageHead from "@/components/PageHead";
import Seo from "@/components/Seo";
import Button from "@/components/Button";
import { store } from "@/data/businesses";
import styles from "./StoreInfo.module.scss";

const telHref = `tel:${store.location.tel.replace(/[^0-9+]/g, "")}`;
const mapQuery = encodeURIComponent(store.location.mapQuery);
const mapEmbed = `https://maps.google.com/maps?q=${mapQuery}&hl=ja&z=16&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export default function StoreInfo() {
  const overview: { icon: ReactNode; k: string; v: string }[] = [
    { icon: <FaStore />, k: "店名", v: store.name },
    { icon: <FaLocationDot />, k: "所在地", v: store.location.address },
    { icon: <FaPhone />, k: "電話番号", v: store.location.tel },
    { icon: <FaRegClock />, k: "営業時間", v: store.location.hours },
    { icon: <FaRegCalendarXmark />, k: "定休日", v: store.location.closed },
  ];

  return (
    <>
      <Seo title="店舗情報・アクセス" description={`${store.name}の店舗情報。${store.location.address} / ${store.location.hours} / ${store.location.closed}`} />
      <PageHead title="店舗情報" en="OUR STORE" sub={store.catchcopy} />

      <div className={styles.page}>
        {/* Story */}
        <section className={styles.story}>
          <div className={styles.story__media}>
            <img src={store.storeImage} alt="栄町食品店の店内" />
          </div>
          <div className={styles.story__text}>
            <p className={styles.story__est}>{store.established}</p>
            <h2 className={styles.story__title}>{store.tagline}</h2>
            {store.story.map((p, i) => (
              <p key={i} className={styles.story__body}>
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Overview */}
        <section className={styles.overview}>
          <h2 className={styles.blockTitle}>店舗概要</h2>
          <dl className={styles.overview__list}>
            {overview.map(({ icon, k, v }) => (
              <div key={k} className={styles.overview__row}>
                <dt>
                  <span className={styles.overview__icon} aria-hidden="true">
                    {icon}
                  </span>
                  {k}
                </dt>
                <dd>{k === "電話番号" ? <a href={telHref} className={styles.overview__tel}>{v}</a> : v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Access */}
        <section className={styles.access} id="access">
          <h2 className={styles.blockTitle}>アクセス</h2>
          <div className={styles.access__map}>
            <iframe
              src={mapEmbed}
              title={`${store.name}の地図`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className={styles.access__note}>
            <FaLocationDot className={styles.access__pin} aria-hidden="true" />
            {store.location.access}
          </p>
          <div className={styles.access__actions}>
            <Button href={mapLink} variant="primary">
              大きな地図で見る
            </Button>
            <Button to="/contact" variant="outline">
              お問い合わせ
            </Button>
          </div>
        </section>
      </div>

      {/* Contact CTA */}
      <section className={styles.cta}>
        <p className={styles.cta__note}>{store.contactNote}</p>
        <Button to="/contact" variant="light">
          お問い合わせはこちら
        </Button>
      </section>
    </>
  );
}
