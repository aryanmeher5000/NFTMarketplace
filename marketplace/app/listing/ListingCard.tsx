"use client";

import { slideIn } from "@/components/animations";
import CardTemplate from "@/components/CardTemplate";
import { Separator } from "@/components/ui/separator";
import { ListingDataBulk } from "@/fetchers/fetchListingBulk";
import { ethers } from "ethers";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaEthereum } from "react-icons/fa";
import BuyItem from "./BuyItem";

export interface CardInputProps {
  name?: string;
  price: number;
  imgSrc?: string;
}

function ListingCard({ id, price, metadata }: ListingDataBulk) {
  const { push } = useRouter();

  return (
    <CardTemplate
      imgSrc={metadata?.raw.metadata.image}
      CardContent={
        <motion.div className="flex flex-col gap-2 p-4" initial="hidden" animate="visible" variants={slideIn}>
          <div className="flex flex-row justify-between items-center font-bold">
            <p className="truncate max-w-[75%]">{metadata?.raw.metadata.name || "(Item Name Unavailable)"}</p>

            <div className="flex flex-row gap-1 items-center truncate max-w-[25%]">
              <p className="truncate">{ethers.formatEther(price)}</p>
              <FaEthereum />
            </div>
          </div>

          <Separator />

          <p className="text-sm truncate max-w-full">{metadata?.collection?.name || "(Collection Name Unavailable)"}</p>
        </motion.div>
      }
      ExtraButtons={<BuyItem />}
      onClick={() => push(`/listing/${id}`)}
    />
  );
}

export default ListingCard;
