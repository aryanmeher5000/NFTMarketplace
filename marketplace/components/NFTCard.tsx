"use client";
import Image from "next/image";
import imagePlaceholder from "@/public/imgPlaceholder2.jpg";
import { FaEthereum } from "react-icons/fa";
import { motion } from "framer-motion";

export interface CardInputProps {
  name: string;
  price: number;
}

const scaleUp = {
  hidden: { opacity: 0, y: 5, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

const slideIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } },
};

function NFTCard(imgSrc?: string) {
  const imageSource = imgSrc ? imgSrc : imagePlaceholder;
  return (
    <motion.div className="rounded-xl bg-card cursor-pointer" initial="hidden" animate="visible" variants={scaleUp}>
      <div className="overflow-hidden rounded-t-2xl">
        <Image src={imageSource} alt="shady" className="object-cover duration-300 hover:scale-105 hover:rounded-xl" />
      </div>
      <motion.div className="flex flex-col p-4 space-y-2 font-bold" initial="hidden" animate="visible" variants={slideIn}>
        <p className="text-lg">Bored Ape #7989</p>
        <div className="flex flex-row gap-1 items-center">
          <p>10</p>
          <FaEthereum />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default NFTCard;
