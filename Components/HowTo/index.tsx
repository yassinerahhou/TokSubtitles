import styles from "./howto.module.scss";
import { MdOutlineSubtitles } from "react-icons/md";
import { SiFastapi } from "react-icons/si";

const HowTo = () => {
  return (
    <>
      <div className={styles.howToContainer}>
        <div className={styles.headlineContainer}>
          <h1 className={styles.h1Headline}>
            How To Get Subtitles With{" "}
            <span className={styles.markapp}>AnimSub</span>{" "}
            <MdOutlineSubtitles />
          </h1>
          <p className={styles.easyP}>
            Easy Way <SiFastapi />
          </p>
        </div>

        {/* VIDEO EXPLAIN */}
        <div className={styles.videoExplain}>
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/TpUCdgMuaqI?si=q9uekEcRDc3VUHJF"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            // referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </div>
    </>
  );
};

export default HowTo;
