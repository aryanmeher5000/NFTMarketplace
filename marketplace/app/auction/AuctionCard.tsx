"use client";
import { slideIn } from "@/components/animations";
import CardTemplate from "@/components/CardTemplate";
import { Separator } from "@/components/ui/separator";
import { AuctionDataBulk } from "@/fetchers/fetchAuctionBulk";
import { ethers } from "ethers";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaEthereum } from "react-icons/fa";

export interface CardInputProps {
  name?: string;
  price: number;
  imgSrc?: string;
}

function AuctionCard({ id, startingPrice, transactionHash, metadata }: AuctionDataBulk) {
  const { push } = useRouter();

  return (
    <CardTemplate
      imgSrc={metadata?.raw.metadata.image}
      CardContent={
        <motion.div className="flex flex-col p-4 space-y-2 font-bold" initial="hidden" animate="visible" variants={slideIn}>
          <p className="text-lg">{metadata?.raw?.metadata?.name || "(Name Not Provided)"}</p>

          <div className="flex flex-row gap-1 items-center">
            <p>{ethers.formatEther(startingPrice)}</p>
            <FaEthereum />
          </div>

          <Separator />

          <p className="text-sm">{metadata?.collection?.name || "(Collection Name Unavailable)"}</p>
        </motion.div>
      }
      onClick={() => push(`/auctions/${id}?auctionTransactionHash=${transactionHash}`)}
    />
  );
}

export default AuctionCard;
