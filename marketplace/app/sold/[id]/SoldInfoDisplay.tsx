"use client";

import { fetchSold } from "@/fetchers/fetchSold";
import { useQuery } from "@tanstack/react-query";
import { glowUp } from "@/components/animations";
import { motion } from "framer-motion";
import { FaEthereum } from "react-icons/fa";
import ItemBasicInfoDisplay from "@/components/ItemBasicInfoDisplay";
import DisplayInsights from "@/components/DisplayInsights";
import Link from "next/link";
import DataNotFound from "@/components/DataNotFound";
import { formatEther } from "viem";

const SoldInfoDisplay = ({ queryKey, soldId }: { queryKey: string[]; soldId: string }) => {
  const { data: sold } = useQuery({ queryKey, queryFn: () => fetchSold(soldId) });

  if (!sold) return <DataNotFound />;

  return (
    <ItemBasicInfoDisplay
      data={sold}
      MainComponent={
        <motion.div className="space-y-4 max-w-full" initial="hidden" animate="visible" variants={glowUp}>
          <Link
            href={`/profile/${sold?.seller}?queryType=listing`}
            className="text-muted-foreground text-sm mt-3 truncate hover:underline"
          >
            Buyer: <span className="text-foreground font-bold">{sold?.seller}</span>
          </Link>

          <p className="font-bold text-lg">
            <span className="text-muted-foreground text-sm font-normal">Sold For: </span>
            {formatEther(BigInt(sold?.price))} <FaEthereum className="inline-block" />
          </p>
        </motion.div>
      }
      ExtraComponent={<DisplayInsights nftAddress={sold.nftAddress} tokenId={sold.tokenId} sellerId={sold?.seller} />}
    />
  );
};

export default SoldInfoDisplay;
