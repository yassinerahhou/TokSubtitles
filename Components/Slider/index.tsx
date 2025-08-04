"use client";

import { useRef } from "react";
import styles from "./slider.module.scss";

import imageSlider from "@/public/peranime2.webp";
import Image from "next/image";
import SocialMediaSide from "../SocialMediaSide";

const Slider = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <div className={styles.SliderContainer}>
        <div className={styles.leftIntroWeb}>
          {/* Headline Intro */}
          <div className={styles.headlineIntro}>
            <h1 className={styles.h1Headline}>
              <span className={styles.spanMark}>Subtitle</span> Your Short Anime
              Episode with AI
            </h1>
          </div>
          {/* Upload Input */}
          <div className={styles.UploadContainerInput}>
            <input
              type="file"
              id="inputUploadVideo"
              name="inputUploadVideo"
              style={{ display: "none" }}
              ref={fileInputRef}
              accept="video/*"
            />
            <div onClick={handleUploadClick} className={styles.uploadGrp}>
              <button className={styles.uploadVideoBtn} type="button">
                Upload Video
              </button>
              <p className={styles.orP}>Or</p>
              <p className={styles.dragVideo}>Drag & Drop | Paste Video</p>
              <p className={styles.typeVideoP}>
                MP4, WAV & More — We&aposve Got You Covered!
              </p>
            </div>
          </div>
        </div>

        <div className={styles.exVideo}>
          <Image
            src={imageSlider}
            alt="Anime episode preview"
            className={styles.imgSlider}
            priority
          />
          <p className={styles.subP}>
            &aposI&aposll protect you!&apos — Okarun
          </p>
          {/* <video autoPlay>
            <source src="/ann.mp4" type="video/mp4" />
            <source src="/ann.mp4" type="video/ogg" />
          </video> */}
        </div>
      </div>
      <SocialMediaSide />
    </>
  );
};

export default Slider;
