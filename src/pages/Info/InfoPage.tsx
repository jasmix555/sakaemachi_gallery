"use client";

import { useParams } from "react-router-dom";
import PageHead from "@/components/PageHead";
import Seo from "@/components/Seo";
import Button from "@/components/Button";
import { infoPages } from "@/data/info";
import styles from "./InfoPage.module.scss";

export default function InfoPage() {
  const { slug = "" } = useParams();
  const data = infoPages[slug];

  if (!data) {
    return (
      <div className={styles.missing}>
        <Seo title="ページが見つかりません" />
        <p className={styles.missing__title}>ページが見つかりませんでした</p>
        <Button to="/" variant="primary">
          トップへ戻る
        </Button>
      </div>
    );
  }

  return (
    <>
      <Seo title={data.title} description={data.intro ?? data.title} />
      <PageHead title={data.title} en={data.en} sub={data.intro} />

      <div className={styles.page}>
        {data.blocks.map((block, i) => (
          <section key={i} className={styles.block}>
            {block.heading && <h2 className={styles.block__heading}>{block.heading}</h2>}

            {block.paragraphs?.map((p, j) => (
              <p key={j} className={styles.block__para}>
                {p}
              </p>
            ))}

            {block.rows && (
              <dl className={styles.rows}>
                {block.rows.map(([k, v]) => (
                  <div key={k} className={styles.rows__row}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {block.qa && (
              <ul className={styles.qa}>
                {block.qa.map((item) => (
                  <li key={item.q} className={styles.qa__item}>
                    <p className={styles.qa__q}>Q. {item.q}</p>
                    <p className={styles.qa__a}>{item.a}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
