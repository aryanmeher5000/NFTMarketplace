"use client";
import Image from "next/image";
import fallbackImg from "@/public/imgPlaceholder2.jpg";
import { useState } from "react";

const ImgWithFallback = ({ imgSrc, style }: { imgSrc?: string; style?: string }) => {
  const [imgErr, setImgErr] = useState(false);

  // Ensure metadata image exists and is a valid URL
  const imageSrc = !imgErr && imgSrc ? imgSrc : fallbackImg.src;

  return <Image src={imageSrc} width={250} height={20} onError={() => setImgErr(true)} alt="NFT Image" className={style} />;
};

export default ImgWithFallback;
