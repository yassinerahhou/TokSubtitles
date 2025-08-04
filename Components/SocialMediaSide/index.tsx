import styles from "./socialmediaside.module.scss";
import { FaFacebookF } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";
import { TbBrandYoutubeKids } from "react-icons/tb";
import { RiTwitterXFill } from "react-icons/ri";
import { FaShareSquare } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";

export default function SocialMediaSide() {
  return (
    <>
      <div className={styles.mediaAside}>
        <ul className={styles.mediaList}>
          <li>
            <FaShareSquare
              color="black"
              className={styles.iconMeida}
              fontSize={40}
            />
          </li>

          <li>
            <FaFacebookF
              color="#1877F2"
              className={styles.iconMeida}
              fontSize={40}
            />
          </li>
          <li>
            <CiInstagram
              color="#1D9BF0"
              className={styles.iconMeida}
              fontSize={40}
            />
          </li>
          <li>
            <TbBrandYoutubeKids
              color="#E4405F"
              className={styles.iconMeida}
              fontSize={40}
            />
          </li>
          <li>
            <RiTwitterXFill
              color="#1DA1F2"
              className={styles.iconMeida}
              fontSize={40}
            />
          </li>
          <li>
            <CiLinkedin
              color="#1DA1F2"
              className={styles.iconMeida}
              fontSize={40}
            />
          </li>
        </ul>
      </div>
    </>
  );
}
