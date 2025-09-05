"use client";

import { useRef, useState } from "react";
import styles from "./slider.module.scss";
import Image from "next/image";
import SocialMediaSide from "../SocialMediaSide";

export default function Slider() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const TIKTOK_RE = /^(https?:\/\/)?(www\.)?tiktok\.com\/.+/i;

  function triggerFile() {
    fileRef.current?.click();
  }

  async function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setError(null);
    setLoading(true);
    try {
      // TODO: upload -> /api/transcribe (fmt: srt|vtt|txt)
    } catch {
      setError("Failed to analyze the file. Please try again.");
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  }

  function onDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(true);
  }
  function onDragLeave() {
    setDragOver(false);
  }
  async function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (!f) return;
    const fake = { target: { files: [f] } } as any;
    onPickFile(fake);
  }

  async function onSubmitUrl(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!TIKTOK_RE.test(url.trim())) {
      setError("Paste a valid TikTok link.");
      return;
    }
    setLoading(true);
    try {
      // TODO: POST -> /api/extract-from-url  ({ url, fmt })
    } catch {
      setError(
        "Couldn’t fetch subtitles from this link. Try another or upload the video."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className={styles.SliderContainer}>
        {/* LEFT */}
        <div className={styles.leftIntroWeb}>
          <span className={styles.badge}>TokSubtitles.com</span>

          <div className={styles.headlineIntro}>
            <h1 className={styles.h1Headline}>
              Detect & download{" "}
              <span className={styles.spanMark}>TikTok subtitles</span>
            </h1>
            <p className={styles.subLead}>
              Paste a link or upload your video. Get clean files as{" "}
              <strong>SRT</strong>, <strong>VTT</strong>, or{" "}
              <strong>TXT</strong>. We don’t burn captions into the video — we
              just extract them.
            </p>
          </div>

          {/* URL form */}
          <form
            onSubmit={onSubmitUrl}
            className={styles.urlForm}
            aria-label="TikTok link form"
          >
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.tiktok.com/@user/video/1234567890"
              inputMode="url"
              className={styles.urlInput}
              aria-label="Paste TikTok link"
            />
            <button
              type="submit"
              disabled={loading}
              className={styles.primaryBtn}
            >
              {loading ? "Processing…" : "Fetch subtitles"}
            </button>
          </form>
          <div className={styles.helperText}>Outputs: SRT · VTT · TXT</div>

          {/* Upload / DnD */}
          <div
            className={`${styles.uploadArea} ${
              dragOver ? styles.uploadAreaHover : ""
            }`}
            onClick={triggerFile}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            role="button"
            tabIndex={0}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") && triggerFile()
            }
            aria-label="Upload or drop a video to detect subtitles"
          >
            <button type="button" className={styles.secondaryBtn}>
              Upload video
            </button>
            <span className={styles.orDot}>or</span>
            <span className={styles.dimText}>Drag & drop</span>
            <div className={styles.types}>MP4 · WEBM · WAV & more</div>
            <input
              ref={fileRef}
              type="file"
              accept="video/*,audio/*"
              onChange={onPickFile}
              className={styles.hiddenInput}
            />
          </div>

          {error && <p className={styles.errorText}>{error}</p>}

          <ul className={styles.bullets}>
            <li>Accurate timestamps</li>
            <li>No video editing</li>
            <li>Privacy-first</li>
          </ul>
        </div>

        {/* RIGHT (static preview) */}
        <div className={styles.previewSide}>
          <div className={styles.previewCard}>
            <Image
              src="/hero-1.webp"
              alt="TokSubtitles.com preview"
              className={styles.previewImg}
              width={960}
              height={540}
              priority
            />
            <p className={styles.captionDemo}>&quot;I’ll protect you!&quot;</p>
          </div>

          <div className={styles.formatsRow}>
            <div className={styles.formatPill}>
              <span>SRT</span>
              <small>Editors</small>
            </div>
            <div className={styles.formatPill}>
              <span>VTT</span>
              <small>Web</small>
            </div>
            <div className={styles.formatPill}>
              <span>TXT</span>
              <small>Raw</small>
            </div>
          </div>
        </div>
      </section>

      <SocialMediaSide />
    </>
  );
}
