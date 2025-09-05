"use client";

import { useEffect, useState } from "react";
import styles from "./socialmediaside.module.scss";

import { FaFacebookF, FaShareSquare } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { CiLinkedin } from "react-icons/ci";
import { CiInstagram } from "react-icons/ci";
import { TbBrandYoutubeKids } from "react-icons/tb";

export default function SocialMediaSide() {
  const [shareUrl, setShareUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // avoid SSR issues
    setShareUrl(window.location.href);
  }, []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore
    }
  };

  const encoded = encodeURIComponent(shareUrl || "");
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
    x: `https://twitter.com/intent/tweet?url=${encoded}&text=${encodeURIComponent(
      "Check out TokSubtitles.com — Detect & download TikTok subtitles (SRT/VTT/TXT)"
    )}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
  };

  // NOTE: Instagram/Youtube ماعندهمش share URL رسمي من الويب بنفس الطريقة،
  // خليهوم كرابط لقنواتك (بدّلها لاحقاً).
  const socialProfiles = {
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
  };

  return (
    <aside className={styles.mediaAside} aria-label="Share and social links">
      <ul className={styles.mediaList}>
        {/* Copy / Share */}
        <li>
          <button
            type="button"
            onClick={onCopy}
            className={styles.iconBtn}
            aria-label="Copy page link"
            title="Copy link"
            data-tip={copied ? "Copied!" : "Copy link"}
          >
            <FaShareSquare className={styles.icon} />
          </button>
        </li>

        {/* Facebook */}
        <li>
          <a
            href={shareLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconBtn}
            aria-label="Share on Facebook"
            title="Share on Facebook"
            data-tip="Facebook"
          >
            <FaFacebookF className={styles.icon} />
          </a>
        </li>

        {/* X (Twitter) */}
        <li>
          <a
            href={shareLinks.x}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconBtn}
            aria-label="Share on X"
            title="Share on X"
            data-tip="X"
          >
            <RiTwitterXFill className={styles.icon} />
          </a>
        </li>

        {/* LinkedIn */}
        <li>
          <a
            href={shareLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconBtn}
            aria-label="Share on LinkedIn"
            title="Share on LinkedIn"
            data-tip="LinkedIn"
          >
            <CiLinkedin className={styles.icon} />
          </a>
        </li>

        {/* Instagram (profile link placeholder) */}
        <li>
          <a
            href={socialProfiles.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconBtn}
            aria-label="Visit Instagram"
            title="Instagram"
            data-tip="Instagram"
          >
            <CiInstagram className={styles.icon} />
          </a>
        </li>

        {/* YouTube (profile link placeholder) */}
        <li>
          <a
            href={socialProfiles.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconBtn}
            aria-label="Visit YouTube"
            title="YouTube"
            data-tip="YouTube"
          >
            <TbBrandYoutubeKids className={styles.icon} />
          </a>
        </li>
      </ul>
    </aside>
  );
}
