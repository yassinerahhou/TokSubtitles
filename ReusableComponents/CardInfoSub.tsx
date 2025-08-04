import styles from "@/Components/FontStyleSection/fontstylesection.module.scss";

interface propsTypesCardInfo {
  headline: string;
  description: string;
  IconTag: React.ElementType;
}

const CardInfoSub = ({
  headline,
  description,
  IconTag,
}: propsTypesCardInfo) => {
  return (
    <>
      <div className={styles.cardInfoSub}>
        <h2 className={styles.h1Card}>
          <IconTag />
          {headline}
        </h2>
        <p className={styles.pInfo}>{description}</p>
      </div>
    </>
  );
};

export default CardInfoSub;
