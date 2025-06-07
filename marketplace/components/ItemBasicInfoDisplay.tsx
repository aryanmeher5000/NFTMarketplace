"use client";

import { BasicMetadata, BasicNFTData } from "@/fetchers/helpers/interfaces";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { becomeVisible, glowUp, slideRight } from "./animations";
import ImgWithFallback from "./ImgWithFallback";
import { Separator } from "./ui/separator";
import Link from "next/link";

interface InputData extends BasicNFTData {
  seller: string;
  metadata?: BasicMetadata;
}

const ItemBasicInfoDisplay = ({
  data,
  MainComponent,
  ExtraComponent,
}: {
  data?: InputData;
  MainComponent?: React.ReactNode;
  ExtraComponent?: React.ReactNode;
}) => {
  if (!data) return null;

  const date = new Date(Number(data.blockTimestamp) * 1000);

  return (
    <div className="md:h-[calc(100vh-98px)] md:grid md:gap-6 md:grid-cols-3 w-full">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full lg:col-span-1 flex flex-col items-center justify-center"
      >
        <ImgWithFallback imgSrc={data?.metadata?.raw.metadata?.image} style="w-full h-auto rounded-lg" />
      </motion.div>

      <div className="md:col-span-2 space-y-4 md:overflow-y-auto md:h-full md:sticky md:top-0 customScrollbar">
        <motion.div className="mt-4 lg:mt-0" initial="hidden" animate="visible" variants={glowUp}>
          <h1 className="text-3xl font-extrabold">{data?.metadata?.raw.metadata.name || "(Name Not Provided)"}</h1>

          <Link
            href={`/profile/${data.seller}?queryType=listing`}
            className="text-muted-foreground text-sm mt-3 hover:underline"
          >
            Seller: <span className="text-foreground font-bold">{data?.seller}</span>
          </Link>

          <p className="text-muted-foreground text-sm mt-2">
            Created on: <span className="text-foreground">{date.toLocaleDateString()}</span>
          </p>
        </motion.div>

        <Separator />

        {MainComponent}

        <Separator />

        <ContractInfoDisplay metadata={data?.metadata} tokenId={data.tokenId} />

        <Separator />

        <ItemInfoDisplay metadata={data?.metadata} />

        {ExtraComponent && <Separator />}

        {ExtraComponent}
      </div>
    </div>
  );
};

export default ItemBasicInfoDisplay;

export function ContractInfoDisplay({ metadata, tokenId }: { metadata?: BasicMetadata; tokenId: string }) {
  return (
    <motion.div className="mt-4 space-y-4 lg:mt-0" initial="hidden" animate="visible" variants={glowUp}>
      <p className="text-muted-foreground text-sm ">About Contract</p>

      <div className="flex gap-2 items-center">
        {metadata?.collection?.bannerImageUrl ? (
          <Image
            src={metadata.collection.bannerImageUrl}
            width={32}
            height={32}
            alt="collection_banner_image"
            className="rounded-full border-2 border-purple-400"
          />
        ) : (
          <div className="px-2 py-1 bg-blue-400/20 text-blue-400 font-bold rounded-md text-xs">
            {metadata?.contract.symbol}
          </div>
        )}

        <p className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          {metadata?.collection?.name || metadata?.contract.name || "(Unnamed Collection)"}
        </p>
      </div>

      <div className="space-y-2 font-medium border-2 border-border p-3 rounded-lg w-fit bg-card/50 max-w-full">
        <div className="text-xs md:text-sm flex items-center gap-2">
          <p className="text-muted-foreground">Contract: </p>
          <Link
            href={`/collection/${metadata?.contract.address}?queryType=listing`}
            className="bg-blue-500/10 px-2 py-1 rounded text-blue-300 truncate hover:underline"
          >
            {metadata?.contract.address}
          </Link>
        </div>

        <div className="text-xs md:text-sm flex items-center gap-2">
          <p className="text-muted-foreground">Token ID: </p>
          <p className="bg-purple-500/10 px-2 py-1 rounded text-purple-300 truncate">{tokenId}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function ItemInfoDisplay({ metadata }: { metadata?: BasicMetadata }) {
  return (
    <div className="space-y-4">
      <p className="text-muted-foreground text-sm">About NFT</p>

      <DisplayDescription description={metadata?.description} />

      <DisplayTraits traits={metadata?.raw.metadata.attributes} />
    </div>
  );
}

export function DisplayDescription({ description }: { description?: string }) {
  const [expanded, setExpanded] = useState(false);
  const truncatedDescription = description && description.length > 150 ? description.slice(0, 150) + "..." : description;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={becomeVisible}
      className="border-2 border-border p-4 rounded-xl"
    >
      <p className="mb-2 text-muted-foreground">Description</p>

      <p className="text-secondary-foreground leading-relaxed">
        {!description ? "Description not provided!" : expanded ? description : truncatedDescription}
      </p>

      {description && description.length > 150 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </motion.div>
  );
}

export function DisplayTraits({ traits }: { traits?: { trait_type: string; value: string }[] }) {
  const getTraitColor = (index: number) => {
    const colors = [
      "from-blue-400 to-blue-600",
      "from-purple-400 to-purple-600",
      "from-pink-400 to-pink-600",
      "from-indigo-400 to-indigo-600",
      "from-cyan-400 to-cyan-600",
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-4 border-2 border-border rounded-lg p-4">
      <motion.div initial="hidden" animate="visible" variants={becomeVisible} className="flex items-center gap-2">
        <p className="text-md text-muted-foreground font-medium">Traits</p>
      </motion.div>

      {traits && traits?.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {traits.map((trait, index) => (
            <motion.div
              key={index}
              className={`flex flex-col bg-${getTraitColor(index)} rounded-lg space-y-2 border border-border p-4`}
              initial="hidden"
              animate="visible"
              variants={slideRight}
            >
              <p className="text-xs uppercase truncate text-muted-foreground">{trait.trait_type}</p>
              <p className="text-lg font-semibold truncate">{trait.value}</p>
            </motion.div>
          ))}
        </div>
      ) : (
        "Traits not provided!"
      )}
    </div>
  );
}
