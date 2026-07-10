"use client";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "@/components/Button";
import Seo from "@/components/Seo";
import ProductCard from "@/components/ProductCard";
import { store, products, news } from "@/data/businesses";
import { fadeUp, viewportOnce } from "@/lib/motion";
import styles from "./Home.module.scss";

const featured = products.filter((p) => p.popular).slice(0, 3);
const seasonal = products.find((p) => p.category === "seasonal" && p.available) ?? products[0];

const storeJsonLd = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  name: store.name,
  description: store.catchcopy,
  telephone: store.location.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: store.location.address,
    addressCountry: "JP",
  },
  openingHours: "Mo-Tu,Th-Su 09:00-18:30",
};

export default function Home() {
  return (
    <>
      <Seo
        title={store.tagline}
        description={store.catchcopy}
        jsonLd={storeJsonLd}
      />

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.hero__bg} aria-hidden="true">
          <img src={store.heroImage} alt="" />
        </div>
        <div className={styles.hero__content}>
          <p className={styles.hero__store}>{store.name}</p>
          <h1 className={styles.hero__headline}>{store.tagline}</h1>
          <p className={styles.hero__copy}>{store.catchcopy}</p>

          <Link to={`/products/${seasonal.slug}`} className={styles.hero__featured}>
            <span className={styles.hero__featuredLabel}>季節のおすすめ</span>
            <span className={styles.hero__featuredName}>{seasonal.name} ▸</span>
          </Link>

          <div className={styles.hero__cta}>
            <Button to="/products" variant="primary">
              商品を見る
            </Button>
            <Button to={`/products/${seasonal.slug}`} variant="light">
              ご注文はこちら
            </Button>
          </div>
        </div>
      </section>

      {/* ── Featured products ── */}
      <section className={styles.section}>
        <div className={styles.section__inner}>
          <header className={styles.section__head}>
            <div>
              <p className={styles.section__en}>RECOMMENDED</p>
              <h2 className={styles.section__title}>おすすめの商品</h2>
              <p className={styles.section__sub}>旬のおすすめと、人気の品をお選びいただけます。</p>
            </div>
            <Link to="/products" className={styles.section__more}>
              商品一覧へ ▸
            </Link>
          </header>

          <motion.div
            className={styles.grid}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          >
            {featured.map((p) => (
              <motion.div key={p.slug} variants={fadeUp}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── News teaser ── */}
      <section className={`${styles.section} ${styles["section--tint"]}`}>
        <div className={styles.section__inner}>
          <header className={styles.section__head}>
            <div>
              <p className={styles.section__en}>NEWS</p>
              <h2 className={styles.section__title}>お知らせ</h2>
              <p className={styles.section__sub}>新商品や季節のご案内をお届けします。</p>
            </div>
            <Link to="/news" className={styles.section__more}>
              すべて見る ▸
            </Link>
          </header>

          <ul className={styles.news}>
            {news.slice(0, 3).map((n) => (
              <li key={n.id}>
                <Link to="/news" className={styles.news__row}>
                  <span className={styles.news__date}>{n.date}</span>
                  <span className={styles.news__tag}>{n.category}</span>
                  <span className={styles.news__title}>{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Store teaser ── */}
      <section className={styles.section}>
        <div className={`${styles.section__inner} ${styles.storeTeaser}`}>
          <div className={styles.storeTeaser__media}>
            <img src={store.storeImage} alt="栄町食品店の店内" loading="lazy" />
          </div>
          <div className={styles.storeTeaser__text}>
            <p className={styles.section__en}>OUR STORE</p>
            <h2 className={styles.section__title}>{store.established}</h2>
            <p className={styles.storeTeaser__body}>{store.story[0]}</p>
            <div className={styles.storeTeaser__cta}>
              <Button to="/store" variant="primary">
                店舗情報を見る
              </Button>
              <Button to="/store#access" variant="outline">
                アクセス
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
