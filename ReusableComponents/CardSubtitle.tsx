import styles from "@/Components/FontStyleSection/fontstylesection.module.scss";
import Image, { StaticImageData } from "next/image";

interface propsTypesCard {
  ImageSr: string | StaticImageData;
  textEp: string;
}

const CardSubtitle = ({ ImageSr, textEp }: propsTypesCard) => {
  return (
    <>
      <div className={styles.cardSubtitle}>
        <Image
          src={ImageSr}
          alt="Subtitle customization example"
          className={styles.imageSub}
        />
        <p className={styles.subSen}>{textEp}</p>
      </div>
    </>
  );
};

export default CardSubtitle;
