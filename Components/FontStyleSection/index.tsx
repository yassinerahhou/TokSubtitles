// import Image from "next/image";
import styles from "./fontstylesection.module.scss";
import { BsFileEarmarkFontFill } from "react-icons/bs";

import { IoLanguageSharp } from "react-icons/io5";
import { RiNumbersFill } from "react-icons/ri";
import { MdHighQuality } from "react-icons/md";

// import imageSubtitle from "@/public/peranime.PNG";
import imageSubtitle from "@/public/peranime.webp";
// import imageSubtitle2 from "@/public/peranime3.PNG";
import imageSubtitle2 from "@/public/peranime3.webp";
// import imageSubtitle3 from "@/public/peranime4.PNG";
import imageSubtitle3 from "@/public/peranime4.webp";
// import imageSubtitle4 from "@/public/peranime5.PNG";
import imageSubtitle4 from "@/public/peranime5.webp";
import CardSubtitle from "@/ReusableComponents/CardSubtitle";
import CardInfoSub from "@/ReusableComponents/CardInfoSub";
import { FaBusinessTime } from "react-icons/fa6";

const FontStyleSection = () => {
  const PerviewImages = [
    {
      textEp: "There is always only one truth!",
      imageSubtitle: imageSubtitle,
    },

    {
      textEp: "هناك دائما حقيقة واحدة فقط!",
      imageSubtitle: imageSubtitle2,
    },

    {
      textEp: "真実は常に一つだけあります!",
      imageSubtitle: imageSubtitle3,
    },

    {
      textEp: "There is always only one truth!",
      imageSubtitle: imageSubtitle4,
    },
  ];

  const FontFeatures = [
    {
      headline: "Customize Font & Background Color",
      description:
        "Adjust the font size, choose from various font families, and set a background color that suits your style.",
      IconTag: BsFileEarmarkFontFill,
    },
    {
      headline: "Multiple Languages",
      description:
        "Select from a variety of languages to subtitle your anime episode in the language you prefer.",
      IconTag: IoLanguageSharp,
    },
    {
      headline: "Subtitle Accuracy Over 80%",
      description:
        "Enjoy subtitles with high accuracy, providing clear and understandable translations.",
      IconTag: RiNumbersFill,
    },
    {
      headline: "High-Quality Video & Subtitles",
      description:
        "Get high-quality video along with an optional downloadable SRT subtitle file, which you can edit if needed.",
      IconTag: MdHighQuality,
    },
  ];

  return (
    <section className={styles.fontContainer}>
      {/* HEADLINE ABOUT FONT */}
      <div className={styles.HeadlineAboutFont}>
        <h1 className={styles.h1Generate}>
          Generate accurate subtitles automatically
        </h1>
        <p className={styles.tagline}>
          <FaBusinessTime /> And Save Time
        </p>
      </div>

      {/* Different Styles OF Fonts */}
      <div className={styles.DiffrentStyles}>
        {/* LEFT EXAMPLE SHOWCASE */}
        <div className={styles.leftShowEx}>
          {PerviewImages.map((imageObj, index) => {
            return (
              <CardSubtitle
                key={index}
                ImageSr={imageObj.imageSubtitle}
                textEp={imageObj.textEp}
              />
            );
          })}
        </div>

        {/* FEATURE DESCRIPTION */}
        <div className={styles.aboutSubtitles}>
          {FontFeatures.map((feature, index) => {
            return (
              <CardInfoSub
                key={index}
                headline={feature.headline}
                description={feature.description}
                IconTag={feature.IconTag}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FontStyleSection;
