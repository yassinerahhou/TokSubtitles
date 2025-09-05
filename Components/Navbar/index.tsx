"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { GiUpgrade } from "react-icons/gi";
import { RiVideoUploadLine } from "react-icons/ri";

import styles from "./navbar.module.scss";
import logo from "@/public/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setIsMenuOpen((v) => !v);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setIsMenuOpen(false);
    if (isMenuOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <>
      <div className={styles.deco} />

      <nav className={styles.navAnimeSub} aria-label="Primary">
        {/* LOGO + BRAND */}
        <div className={styles.logoApp}>
          <Image
            src={logo}
            alt="TokSubtitles.com logo"
            className={styles.logoClass}
            priority
          />
          <span className={styles.brandText}>
            TokSubtitles<span className={styles.brandDot}>.com</span>
          </span>
        </div>

        {/* HAMBURGER */}
        <button
          className={styles.hamburger}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-controls="main-menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>

        {/* LINKS */}
        <div
          id="main-menu"
          className={`${styles.listNav} ${
            isMenuOpen ? styles.listNavOpen : ""
          }`}
        >
          <ul className={styles.ulList}>
            <li>
              <Link href="/tiktok-subtitle-downloader">TikTok Subtitles</Link>
            </li>
            <li>
              <Link href="/how-it-works">How it works</Link>
            </li>
            <li>
              <Link href="/pricing">Pricing</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
          </ul>
        </div>

        {/* CTAS */}
        <div
          className={`${styles.uploadContainer} ${
            isMenuOpen ? styles.uploadContainerOpen : ""
          }`}
        >
          <button className={styles.btnOutline}>
            <RiVideoUploadLine />
            <span className={styles.btnText}>Upload</span>
          </button>
          <button className={styles.btnGhost}>Sign in</button>
          <button className={styles.btnUpgrade}>
            <GiUpgrade />
            <span className={styles.btnText}>Upgrade</span>
          </button>
        </div>
      </nav>

      {/* OVERLAY (mobile) */}
      <div
        ref={overlayRef}
        className={`${styles.overlay} ${isMenuOpen ? styles.overlayShow : ""}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden={!isMenuOpen}
      />
    </>
  );
};

export default Navbar;
