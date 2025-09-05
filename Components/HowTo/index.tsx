"use client";

import styles from "./howto.module.scss";
import { MdOutlineSubtitles } from "react-icons/md";
import { SiFastapi } from "react-icons/si";
import { RiDownloadCloud2Line } from "react-icons/ri";
import { IoLinkOutline } from "react-icons/io5";

export default function HowTo() {
  return (
    <section className={styles.howToContainer} aria-labelledby="how-to-title">
      {/* Headline */}
      <header className={styles.headlineContainer}>
        <h2 id="how-to-title" className={styles.h1Headline}>
          How to download TikTok subtitles with{" "}
          <span className={styles.markapp}>TokSubtitles.com</span>{" "}
          <MdOutlineSubtitles aria-hidden />
        </h2>
        <p className={styles.easyP}>
          Fast & simple <SiFastapi aria-hidden />
        </p>
      </header>

      {/* Steps */}
      <ol className={styles.steps}>
        <li className={styles.stepItem}>
          <div className={styles.stepIcon}>
            <IoLinkOutline />
          </div>
          <div className={styles.stepContent}>
            <h3>Paste the TikTok link</h3>
            <p>
              Copy the URL of the video from TikTok and paste it in the field on
              the homepage.
            </p>
          </div>
        </li>
        <li className={styles.stepItem}>
          <div className={styles.stepIcon}>
            <MdOutlineSubtitles />
          </div>
          <div className={styles.stepContent}>
            <h3>Fetch subtitles</h3>
            <p>
              We detect and extract available captions automatically. No editing
              or re-encoding.
            </p>
          </div>
        </li>
        <li className={styles.stepItem}>
          <div className={styles.stepIcon}>
            <RiDownloadCloud2Line />
          </div>
          <div className={styles.stepContent}>
            <h3>Download SRT / VTT / TXT</h3>
            <p>
              Export clean files ready for Premiere, CapCut, or the web—no
              watermark.
            </p>
          </div>
        </li>
      </ol>

      {/* Video (responsive) */}
      <div className={styles.videoExplain} aria-label="How it works video">
        <div className={styles.player}>
          <iframe
            title="How to use TokSubtitles.com"
            src="https://www.youtube.com/embed/TpUCdgMuaqI"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          />
        </div>
      </div>
    </section>
  );
}
