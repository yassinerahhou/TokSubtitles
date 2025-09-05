"use client";

import styles from "./fontstylesection.module.scss";
import { IoLanguageSharp } from "react-icons/io5";
import { RiNumbersFill } from "react-icons/ri";
import { MdHighQuality } from "react-icons/md";
import { BsFileEarmarkFontFill } from "react-icons/bs";
import { FaBusinessTime } from "react-icons/fa6";
import CardInfoSub from "@/ReusableComponents/CardInfoSub";

type Snippet = { label: "SRT" | "VTT" | "TXT"; content: string; note: string };

const SRT = `1
00:00:01,200 --> 00:00:03,000
I'll protect you!

2
00:00:03,200 --> 00:00:05,000
Let's go!`;

const VTT = `WEBVTT

00:00:01.200 --> 00:00:03.000
I'll protect you!

00:00:03.200 --> 00:00:05.000
Let's go!`;

const TXT = `I'll protect you!
Let's go!`;

const previews: Snippet[] = [
  { label: "SRT", content: SRT, note: "Best for editors (Premiere, CapCut…)" },
  { label: "VTT", content: VTT, note: "Best for web players" },
  { label: "TXT", content: TXT, note: "Plain transcript" },
];

export default function FontStyleSection() {
  const features = [
    {
      headline: "Export-ready files (SRT / VTT / TXT)",
      description:
        "Download clean subtitle files instantly — no re-encoding, no watermark. Import anywhere.",
      IconTag: BsFileEarmarkFontFill,
    },
    {
      headline: "Accurate timestamps",
      description:
        "Timecodes preserved and aligned so captions stay perfectly in sync.",
      IconTag: RiNumbersFill,
    },
    {
      headline: "Multi-language detection",
      description:
        "Auto-detect spoken language and export in standard formats or plain text.",
      IconTag: IoLanguageSharp,
    },
    {
      headline: "Privacy-first",
      description:
        "We only process what you submit. Your files and captions remain under your control.",
      IconTag: MdHighQuality,
    },
  ];

  return (
    <section
      className={styles.fontContainer}
      aria-labelledby="subtitle-downloader-overview"
    >
      {/* SEO-friendly heading */}
      <div className={styles.HeadlineAboutFont}>
        <h2 id="subtitle-downloader-overview" className={styles.h1Generate}>
          TikTok Subtitle Downloader — Export SRT, VTT, or TXT
        </h2>
        <p
          className={styles.tagline}
          aria-label="Save time with automated subtitle extraction"
        >
          <FaBusinessTime /> Save time. Extract & download in seconds.
        </p>
      </div>

      {/* Previews + Features */}
      <div className={styles.DiffrentStyles}>
        {/* LEFT: real format previews */}
        <div className={styles.leftShowEx}>
          {previews.map((p) => (
            <article key={p.label} className={styles.sampleCard}>
              <header className={styles.sampleHeader}>
                <span className={styles.sampleBadge}>{p.label}</span>
                <span className={styles.sampleNote}>{p.note}</span>
              </header>
              <pre
                className={styles.sampleCode}
                aria-label={`${p.label} example`}
              >
                <code>{p.content}</code>
              </pre>
            </article>
          ))}
        </div>

        {/* RIGHT: product benefits */}
        <div className={styles.aboutSubtitles}>
          {features.map((f, i) => (
            <CardInfoSub
              key={i}
              headline={f.headline}
              description={f.description}
              IconTag={f.IconTag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
