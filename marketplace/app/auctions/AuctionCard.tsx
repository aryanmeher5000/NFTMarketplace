"use client";
import { scaleUp, slideIn } from "@/components/animations";
import ImgWithFallback from "@/components/ImgWithFallback";
import { Auction } from "@/fetchers/helpers/interfaces";
import { ethers } from "ethers";
import { motion } from "framer-motion";
import { FaEthereum } from "react-icons/fa";

export interface CardInputProps {
  name?: string;
  price: number;
  imgSrc?: string;
}

function AuctionCard({ startingPrice, metadata }: Auction) {
  return (
    <motion.div className="rounded-xl bg-card cursor-pointer" initial="hidden" animate="visible" variants={scaleUp}>
      <div className="overflow-hidden rounded-t-2xl">
        <ImgWithFallback
          imgSrc={metadata.raw.metadata.image}
          style="w-full h-[250px] object-cover duration-300 hover:scale-105 hover:rounded-xl"
        />
      </div>
      <motion.div className="flex flex-col p-4 space-y-2 font-bold" initial="hidden" animate="visible" variants={slideIn}>
        <p className="text-lg">{metadata?.raw?.metadata?.name || "(Name Not Provided)"}</p>
        <div className="flex flex-row gap-1 items-center">
          <p>{ethers.formatEther(startingPrice)}</p>
          <FaEthereum />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default AuctionCard;
