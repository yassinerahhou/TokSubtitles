"use client";

import Image from "next/image";
import styles from "./navbar.module.scss";
import { GiUpgrade } from "react-icons/gi";
import { RiVideoUploadLine } from "react-icons/ri";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { useState } from "react";

import logo from "@/public/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div className={styles.deco}></div>
      <nav className={styles.navAnimeSub}>
        {/* LOGO APP */}
        <div className={styles.logoApp}>
          <Image src={logo} alt="logo img" className={styles.logoClass} />
        </div>

        {/* HAMBURGER MENU (Mobile Only) */}
        <div className={styles.hamburger} onClick={toggleMenu}>
          {isMenuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </div>

        {/* UL LIST APP */}
        <div
          className={`${styles.listNav} ${
            isMenuOpen ? styles.listNavOpen : ""
          }`}
        >
          <ul className={styles.ulList}>
            <li>Pricing</li>
            <li>About</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* UPLOAD BTN */}
        <div
          className={`${styles.uploadContainer} ${
            isMenuOpen ? styles.uploadContainerOpen : ""
          }`}
        >
          <button className={styles.btnUpgrade}>
            <GiUpgrade />
            <span className={styles.btnText}>Upgrade</span>
          </button>
          <button className={styles.btnUpgrade}>
            <RiVideoUploadLine />
            <span className={styles.btnText}>Upload</span>
          </button>
          <button className={styles.btnSignup}>Sign up</button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
