"use client";

import { motion } from "framer-motion";
import ImgWithFallback from "./ImgWithFallback";
import { scaleUp, slideIn } from "./animations";
import { BasicMetadata, BasicNFTData } from "@/fetchers/helpers/interfaces";
import { formatEther } from "viem";
import { FaEthereum } from "react-icons/fa6";
import { Separator } from "./ui/separator";

interface InputProps {
  imgSrc?: string;
  onClick: () => void;
  CardContent: React.ReactNode;
  ExtraButtons?: React.ReactNode;
}

interface BasicListingInfo extends BasicNFTData {
  price: string;
  metadata?: BasicMetadata;
}

interface BasicAuctionInfo extends BasicNFTData {
  highestBid?: string;
  startingPrice?: string;
  metadata?: BasicMetadata;
}

function CardTemplate({ imgSrc, onClick, CardContent, ExtraButtons = undefined }: InputProps) {
  return (
    <motion.div className="rounded-xl bg-card" initial="hidden" animate="visible" variants={scaleUp}>
      <div className="cursor-pointer hover:opacity-90 transition-opacity" onClick={onClick}>
        <div className="overflow-hidden rounded-t-2xl">
          <ImgWithFallback
            imgSrc={imgSrc}
            style="w-full h-[225px] object-cover duration-300 hover:scale-105 hover:rounded-xl"
          />
        </div>

        <motion.div initial="hidden" animate="visible" variants={slideIn}>
          {CardContent}
        </motion.div>
      </div>

      {ExtraButtons && (
        <motion.div initial="hidden" animate="visible" variants={slideIn}>
          {ExtraButtons}
        </motion.div>
      )}
    </motion.div>
  );
}

export function DisplayListingCardContent<T extends BasicListingInfo>({ listing }: { listing: T }) {
  return (
    <ItemInfoDisplay
      name={listing.metadata?.raw.metadata.name}
      collectionName={listing.metadata?.collection?.name || listing.metadata?.contract.name}
      price={listing.price}
    />
  );
}

export function DisplayAuctionCardContent<T extends BasicAuctionInfo>({ auction }: { auction: T }) {
  const price = auction.highestBid && Number(auction.highestBid) > 0 ? auction.highestBid : auction.startingPrice;

  return (
    <ItemInfoDisplay
      name={auction.metadata?.raw.metadata.name}
      collectionName={auction.metadata?.collection?.name || auction.metadata?.contract.name}
      price={price}
    />
  );
}

function ItemInfoDisplay({ name, collectionName, price }: { name?: string; collectionName?: string; price?: string }) {
  return (
    <motion.div className="flex flex-col p-2 space-y-2 font-bold" initial="hidden" animate="visible" variants={slideIn}>
      <div className="flex flex-row justify-between items-center font-bold">
        <p className={`truncate ${price ? "max-w-[75%]" : "max-w-[100%]"}`}>{name || "(Item Name Unavailable)"}</p>
        {price && (
          <div className="flex flex-row gap-1 items-center truncate max-w-[25%]">
            <p className="truncate">{formatEther(BigInt(price))}</p>
            <FaEthereum />
          </div>
        )}
      </div>
      <Separator />
      <p className="text-sm truncate max-w-full">{collectionName || "(Collection Name Unavailable)"}</p>
    </motion.div>
  );
}

export default CardTemplate;
