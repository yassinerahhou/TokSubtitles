import styles from "./subtitleform.module.scss";
import { CiSettings } from "react-icons/ci";

const SubtitleForm = () => {
  return (
    <div className={styles.subtitleForm}>
      {/* Preview Section */}
      <div className={styles.perVideo}>
        <p>Choose Font and Language</p>
      </div>

      {/* Subtitles Settings Form */}
      <div className={styles.subtitlesGen}>
        <h1 className={styles.h1Setting}>
          <CiSettings />
          Subtitles Settings
        </h1>

        <div className={styles.inputGroup}>
          <label htmlFor="languageSubtitle" className={styles.labelText}>
            Language
          </label>
          <input
            type="text"
            id="languageSubtitle"
            className={styles.inputField}
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="fontfamily" className={styles.labelText}>
            Font Family
          </label>
          <input type="text" id="fontfamily" className={styles.inputField} />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="fontsize" className={styles.labelText}>
            Font Size
          </label>
          <input type="number" id="fontsize" className={styles.inputField} />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="backgroundtext" className={styles.labelText}>
            Background Color
          </label>
          <input
            type="color"
            id="backgroundtext"
            className={styles.inputField}
          />
        </div>
      </div>
    </div>
  );
};

export default SubtitleForm;
