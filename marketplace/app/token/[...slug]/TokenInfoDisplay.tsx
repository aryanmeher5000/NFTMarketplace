"use client";

import { glowUp } from "@/components/animations";
import DataNotFound from "@/components/DataNotFound";
import DisplayInsights from "@/components/DisplayInsights";
import ImgWithFallback from "@/components/ImgWithFallback";
import { ContractInfoDisplay, ItemInfoDisplay } from "@/components/ItemBasicInfoDisplay";
import fetchNFTMetadata from "@/fetchers/helpers/fetchNFTMetadata";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";

const TokenInfoDisplay = ({
  queryKey,
  nftAddress,
  tokenId,
}: {
  queryKey: string[];
  nftAddress: string;
  tokenId: string;
}) => {
  const { data } = useQuery({ queryKey, queryFn: () => fetchNFTMetadata(nftAddress, tokenId) });
  if (!data) return <DataNotFound />;

  return (
    <div className="md:h-[calc(100vh-98px)] md:grid md:gap-6 md:grid-cols-3 w-full">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full lg:col-span-1 flex flex-col items-center justify-center"
      >
        <ImgWithFallback imgSrc={data?.raw.metadata?.image} style="w-full h-auto rounded-lg" />
      </motion.div>

      <div className="md:col-span-2 space-y-4 md:overflow-y-auto md:h-full md:sticky md:top-0 customScrollbar">
        <motion.div className="mt-4 lg:mt-0" initial="hidden" animate="visible" variants={glowUp}>
          <h1 className="text-3xl font-extrabold">{data?.raw.metadata.name || "(Name Not Provided)"}</h1>
        </motion.div>

        <Separator />

        <ContractInfoDisplay metadata={data} tokenId={tokenId} />

        <Separator />

        <ItemInfoDisplay metadata={data} />

        <DisplayInsights nftAddress={data?.contract.address} tokenId={data?.tokenId} />
      </div>
    </div>
  );
};

export default TokenInfoDisplay;
