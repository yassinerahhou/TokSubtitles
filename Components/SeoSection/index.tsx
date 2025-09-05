"use client";

import styles from "./seoSection.module.scss";

export default function SeoSection() {
  return (
    <section className={styles.seoSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Why use TokSubtitles.com for downloading TikTok subtitles?
        </h2>

        <article className={styles.article}>
          <h3 className={styles.subtitle}>
            No Watermark — Just Clean Subtitles
          </h3>
          <p className={styles.text}>
            Unlike other tools that burn captions into the video,
            TokSubtitles.com simply extracts the original text. You get subtitle
            files you can edit, translate, or repurpose — watermark-free.
          </p>
        </article>

        <article className={styles.article}>
          <h3 className={styles.subtitle}>
            Export in Multiple Formats (SRT, VTT, TXT)
          </h3>
          <p className={styles.text}>
            Whether you’re an editor working in Premiere, a creator publishing
            to YouTube Shorts, or just want a plain transcript, we’ve got you
            covered. Choose SRT, VTT, or TXT in seconds.
          </p>
        </article>

        <article className={styles.article}>
          <h3 className={styles.subtitle}>Works on Any Device & Browser</h3>
          <p className={styles.text}>
            TokSubtitles.com is 100% online. Use it on iPhone, Android, PC, or
            Mac. Compatible with Chrome, Safari, Edge, and Firefox — no installs
            required.
          </p>
        </article>

        <article className={styles.article}>
          <h3 className={styles.subtitle}>Perfect for Creators & Editors</h3>
          <p className={styles.text}>
            Repurpose TikTok content for Instagram Reels or YouTube Shorts with
            accurate subtitles. Boost engagement, accessibility, and reach — all
            without wasting time manually typing captions.
          </p>
        </article>

        <article className={styles.article}>
          <h3 className={styles.subtitle}>
            Free to Try, Upgrade if You Need More
          </h3>
          <p className={styles.text}>
            Get started for free. For higher limits, faster processing, and
            premium support, upgrade anytime. No risk, no login required to
            test.
          </p>
        </article>

        <div className={styles.cta}>
          <a href="/" className={styles.ctaBtn}>
            Paste a TikTok link & Download Subtitles
          </a>
        </div>
      </div>
    </section>
  );
}
