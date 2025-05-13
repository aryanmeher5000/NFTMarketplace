"use client";
import Image from "next/image";
import fallbackImage from "@/public/imgPlaceholder2.jpg";
import { useState } from "react";

interface InputProps {
  imgSrc?: string;
  style?: string;
}

const ImgWithFallback = ({ imgSrc, style }: InputProps) => {
  const [imgErr, setImgErr] = useState(false);
  const imageSrc = !imgErr && imgSrc ? imgSrc : fallbackImage;

  return (
    <Image
      src={imageSrc}
      alt="NFT Image"
      onError={() => setImgErr(true)}
      className={style}
      width={0}
      height={0}
      sizes="100vw"
      style={{ width: "100%", height: "auto" }}
    />
  );
};

export default ImgWithFallback;
