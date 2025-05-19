"use client";
import { slideIn } from "@/components/animations";
import CardTemplate from "@/components/CardTemplate";
import MakeBid from "@/components/MakeBid";
import { Separator } from "@/components/ui/separator";
import { AuctionData } from "@/fetchers/helpers/interfaces";
import getQueryClient from "@/lib/getQueryClient";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaEthereum } from "react-icons/fa";
import { formatEther } from "viem";

export interface CardInputProps {
  name?: string;
  price: number;
  imgSrc?: string;
}

function AuctionCard({ data }: { data: AuctionData }) {
  const { push } = useRouter();
  const queryClient = getQueryClient();

  const { id, startingPrice, highestBid, transactionHash, metadata } = data;
  const currPrice = Number(highestBid) === 0 ? startingPrice : highestBid;

  return (
    <CardTemplate
      imgSrc={metadata?.raw.metadata.image}
      CardContent={
        <motion.div className="flex flex-col p-2 space-y-2 font-bold" initial="hidden" animate="visible" variants={slideIn}>
          <div className="flex flex-row justify-between items-center font-bold">
            <p className="truncate max-w-[75%]">{metadata?.raw.metadata.name || "(Item Name Unavailable)"}</p>

            <div className="flex flex-row gap-1 items-center truncate max-w-[25%]">
              <p className="truncate">{formatEther(BigInt(currPrice))}</p>
              <FaEthereum />
            </div>
          </div>
          <Separator />
          <p className="text-sm truncate max-w-full">
            {metadata?.collection?.name || metadata?.contract.name || "(Collection Name Unavailable)"}
          </p>

          <MakeBid auction={data} />
        </motion.div>
      }
      onClick={() => {
        queryClient.setQueryData(["auction", id, transactionHash], data);
        push(`/auction/${id}?auctionTransactionHash=${transactionHash}`);
      }}
    />
  );
}

export default AuctionCard;
