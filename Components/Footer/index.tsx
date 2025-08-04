import styles from "./footer.module.scss";
import logofooter from "../../public/logo.png";
import Image from "next/image";

import { FaFacebookF } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";
import { TbBrandYoutubeKids } from "react-icons/tb";
import { RiTwitterXFill } from "react-icons/ri";
import { CiLinkedin } from "react-icons/ci";

const Footer = () => {
  return (
    <>
      <footer className={styles.footerContainer}>
        <div className={styles.footerLeft}>
          <div className={styles.logoFooter}>
            <Image
              width={150}
              src={logofooter}
              alt="AnimeSub logo"
              className={styles.logoImg}
            />
          </div>
          <div className={styles.socialMediaFooter}>
            <ul className={styles.socialList}>
              <li className={styles.liSocial} aria-label="Facebook">
                <FaFacebookF />
              </li>
              <li className={styles.liSocial} aria-label="Instagram">
                <CiInstagram />
              </li>
              <li className={styles.liSocial} aria-label="YouTube">
                <TbBrandYoutubeKids />
              </li>
              <li className={styles.liSocial} aria-label="Twitter">
                <RiTwitterXFill />
              </li>
              <li className={styles.liSocial} aria-label="LinkedIn">
                <CiLinkedin />
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerRight}>
          <div className={styles.aboutAnimeSub}>
            <p className={styles.Ptext}>
              <span className={styles.spanWeb}>AnimeSub</span> AI is a tool
              designed for anime organizations to generate episodes in different
              languages, saving time and money.
            </p>
          </div>
          <div className={styles.privacyLinks}>
            <ul className={styles.ulPrivacy}>
              <li className={styles.liPrivacy}>
                <a href="/privacy" className={styles.footerLink}>
                  Privacy Policy
                </a>
              </li>
              <li className={styles.liPrivacy}>
                <a href="/terms" className={styles.footerLink}>
                  Terms & Conditions
                </a>
              </li>
              <li className={styles.liPrivacy}>
                <a href="/about" className={styles.footerLink}>
                  About Us
                </a>
              </li>
              <li className={styles.liPrivacy}>
                <a href="/contact" className={styles.footerLink}>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <div className={styles.rights}>
        <p>All Rights Reserved to AnimeSub © 2025</p>
      </div>
    </>
  );
};

export default Footer;
