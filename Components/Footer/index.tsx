"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./footer.module.scss";

import logo from "@/public/logo.png";
import { FaFacebookF } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { CiInstagram, CiLinkedin } from "react-icons/ci";
import { TbBrandYoutubeKids } from "react-icons/tb";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <>
      <footer className={styles.footer} aria-labelledby="footer-heading">
        <div className={styles.container}>
          {/* Brand + Social */}
          <div className={styles.brandCol}>
            <div className={styles.brandRow}>
              <Image
                src={logo}
                alt="TokSubtitles.com"
                className={styles.logo}
                width={40}
                height={40}
                priority
              />
              <span className={styles.brandName}>
                TokSubtitles<span className={styles.brandDot}>.com</span>
              </span>
            </div>

            <p className={styles.tagline}>
              Detect & download TikTok subtitles as <strong>SRT</strong>,{" "}
              <strong>VTT</strong>, or <strong>TXT</strong>. No watermark. No
              re-encode.
            </p>

            <ul className={styles.socialList} aria-label="Social links">
              <li>
                <a
                  href="https://facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className={styles.iconBtn}
                  title="Facebook"
                >
                  <FaFacebookF />
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className={styles.iconBtn}
                  title="X (Twitter)"
                >
                  <RiTwitterXFill />
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className={styles.iconBtn}
                  title="Instagram"
                >
                  <CiInstagram />
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className={styles.iconBtn}
                  title="YouTube"
                >
                  <TbBrandYoutubeKids />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={styles.iconBtn}
                  title="LinkedIn"
                >
                  <CiLinkedin />
                </a>
              </li>
            </ul>
          </div>

          {/* Nav columns */}
          <nav className={styles.linksGrid} aria-label="Footer">
            <div className={styles.linkCol}>
              <h3 className={styles.colTitle}>Product</h3>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/how-it-works">How it works</Link>
                </li>
                <li>
                  <Link href="/tiktok-subtitle-downloader">
                    TikTok Subtitles
                  </Link>
                </li>
                <li>
                  <Link href="/pricing">Pricing</Link>
                </li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
              </ul>
            </div>

            <div className={styles.linkCol}>
              <h3 className={styles.colTitle}>Resources</h3>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/faq">FAQ</Link>
                </li>
                <li>
                  <Link href="/guides/tiktok-srt">Guide: Export SRT</Link>
                </li>
                <li>
                  <Link href="/guides/vtt">Guide: WebVTT</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className={styles.linkCol}>
              <h3 className={styles.colTitle}>Legal</h3>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms">Terms & Conditions</Link>
                </li>
                <li>
                  <Link href="/cookies">Cookies</Link>
                </li>
                <li>
                  <Link href="/dmca">DMCA</Link>
                </li>
              </ul>
            </div>

            {/* Newsletter تحت الروابط كلها */}
            <div className={styles.newsCol}>
              <h3 className={styles.colTitle}>Stay updated</h3>
              <form className={styles.newsForm}>
                <input
                  type="email"
                  placeholder="you@example.com"
                  aria-label="Email address"
                  className={styles.newsInput}
                />
                <button type="submit" className={styles.newsBtn}>
                  Subscribe
                </button>
              </form>
              <p className={styles.newsNote}>
                Tips on subtitles & repurposing content. No spam, unsubscribe
                anytime.
              </p>
            </div>
          </nav>
        </div>
      </footer>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <p className={styles.copy}>
          © {year} TokSubtitles.com — All rights reserved.
        </p>
      </div>
    </>
  );
}
