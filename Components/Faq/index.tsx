"use client";

import { useMemo, useState } from "react";
import Script from "next/script";
import styles from "./faq.module.scss";

// Small helper to create stable ids/anchors for each question
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type QA = { q: string; a: string };

const faqs: QA[] = [
  {
    q: "What is TokSubtitles.com?",
    a: "TokSubtitles.com is a fast TikTok subtitle downloader. Paste a TikTok link or upload a file and instantly download clean subtitles as SRT, VTT, or TXT—no re-encoding and no watermark.",
  },
  {
    q: "How do I download TikTok subtitles?",
    a: "On the homepage, paste the TikTok video URL and click “Fetch subtitles”. If captions are available, you can download them as SRT, VTT, or TXT. You can also upload the video directly.",
  },
  {
    q: "Which subtitle formats do you support?",
    a: "We support SRT (best for editors like Premiere or CapCut), VTT (best for web players), and TXT (plain transcript).",
  },
  {
    q: "Do you edit or burn captions into the video?",
    a: "No. We only detect and extract subtitle files. You get downloadable SRT/VTT/TXT—no burn-in, no video editing.",
  },
  {
    q: "Can I edit the SRT after downloading?",
    a: "Yes. SRT and VTT are standard text-based formats. You can open them in any subtitle editor and make changes easily.",
  },
  {
    q: "Does it work with private or region-locked TikTok videos?",
    a: "We can only fetch subtitles from publicly accessible links. For private or region-locked content, download your video first and then upload it to extract subtitles.",
  },
  {
    q: "What’s the accuracy of detected subtitles?",
    a: "If the TikTok video already includes captions, we export them as-is (100% match). For audio transcription, accuracy depends on audio quality, language, and noise levels.",
  },
  {
    q: "Do you support multiple languages?",
    a: "Yes. We can detect and export subtitles in multiple languages when available and also provide transcripts as TXT.",
  },
  {
    q: "Is my data private?",
    a: "Yes. We process only what you submit. We don’t burn watermarks, and we don’t re-encode your media. See our Privacy section for details.",
  },
  {
    q: "Is TokSubtitles.com free to use?",
    a: "There’s a free tier for basic usage. For faster processing, higher limits, and priority support, check our pricing.",
  },
  {
    q: "Do I need an account?",
    a: "You can try the basic extraction without signing in. Creating an account unlocks additional export options and higher limits.",
  },
  {
    q: "Where can I learn more?",
    a: "See the How it works page for a step-by-step guide, and visit Pricing for plans. If you need help, contact Support.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setOpen((s) => ({ ...s, [id]: !s[id] }));

  // Build JSON-LD for FAQPage (Rich Results)
  const faqJsonLd = useMemo(() => {
    const mainEntity = faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    }));
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity,
    };
  }, []);

  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      {/* SEO: FAQPage JSON-LD */}
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="faq-title" className={styles.title}>
            TikTok Subtitle Downloader — FAQ
          </h2>
          <p className={styles.subtitle}>
            Everything you need to know about downloading SRT, VTT, and TXT from
            TikTok.
          </p>
        </header>

        <div className={styles.content}>
          <div className={styles.category}>
            <div className={styles.categoryHeader}>
              <span className={styles.categoryIcon} aria-hidden>
                ❓
              </span>
              <h3 className={styles.categoryTitle}>General & Usage</h3>
            </div>

            <div className={styles.questions}>
              {faqs.map((item) => {
                const id = slugify(item.q);
                const isOpen = !!open[id];
                return (
                  <article
                    key={id}
                    className={`${styles.questionItem} ${
                      isOpen ? styles.open : ""
                    }`}
                  >
                    <h4 className={styles.questionHeading}>
                      <button
                        className={styles.questionButton}
                        aria-expanded={isOpen}
                        aria-controls={`${id}-panel`}
                        id={`${id}-button`}
                        onClick={() => toggle(id)}
                      >
                        <span className={styles.question}>{item.q}</span>
                        <span className={styles.icon} aria-hidden>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M4 6L8 10L12 6"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </button>
                    </h4>

                    <div
                      id={`${id}-panel`}
                      role="region"
                      aria-labelledby={`${id}-button`}
                      className={styles.answerWrapper}
                    >
                      <div className={styles.answer}>
                        <p>{item.a}</p>
                        {/* Internal SEO links (natural placement) */}
                        {item.q === "Where can I learn more?" && (
                          <p className={styles.linksRow}>
                            <a href="/how-it-works">How it works</a> ·{" "}
                            <a href="/pricing">Pricing</a> ·{" "}
                            <a href="/contact">Contact</a>
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <p>Still have questions?</p>
          <a href="/contact" className={styles.contactButton}>
            Contact Support
          </a>
        </footer>
      </div>
    </section>
  );
}
