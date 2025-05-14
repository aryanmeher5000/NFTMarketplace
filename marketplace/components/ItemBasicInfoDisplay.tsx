"use client";

import { BasicMetadata, BasicNFTData } from "@/fetchers/helpers/interfaces";
import { motion } from "framer-motion";
import Image from "next/image";
import { becomeVisible, glowUp, slideRight } from "./animations";
import ImgWithFallback from "./ImgWithFallback";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface InputData extends BasicNFTData {
  seller: string;
  metadata?: BasicMetadata;
}

const ItemBasicInfoDisplay = ({ data }: { data: InputData }) => {
  if (!data) return null;

  return (
    <div className="h-[calc(100vh-6.2rem)] lg:grid lg:gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1 flex justify-center items-center h-full">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          <ImgWithFallback
            imgSrc={data?.metadata?.raw.metadata?.image}
            style="w-full h-auto rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
          />
        </motion.div>
      </div>

      <div className="lg:col-span-2 space-y-4 overflow-y-auto h-full pr-2 custom-scrollbar sticky top-0">
        <motion.div className="mt-4 lg:mt-0" initial="hidden" animate="visible" variants={glowUp}>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            {data?.metadata?.raw.metadata.name || "(Name Not Provided)"}
          </h1>

          <p className="text-muted-foreground text-sm mt-1">
            Listed by <span className="font-medium text-blue-400">{data?.seller}</span>
          </p>
        </motion.div>

        <Separator className="bg-gradient-to-r from-purple-400 to-blue-500 h-0.5 opacity-50" />

        <ContractInfoDisplay metadata={data?.metadata} tokenId={data.tokenId} />

        <Separator className="bg-gradient-to-r from-blue-500 to-purple-400 h-0.5 opacity-50" />

        <ItemInfoDisplay metadata={data?.metadata} />
      </div>
    </div>
  );
};

const ContractInfoDisplay = ({ metadata, tokenId }: { metadata?: BasicMetadata; tokenId: string }) => {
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
          <div className="px-2 py-1 bg-blue-500/20 text-blue-400 font-bold rounded-md text-xs">
            {metadata?.contract.symbol}
          </div>
        )}

        <p className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          {metadata?.collection?.name || metadata?.contract.name || "(Unnamed Collection)"}
        </p>
      </div>

      <motion.div
        className="space-y-2 font-medium border-2 border-blue-400/30 p-3 rounded-lg w-fit bg-card/50 backdrop-blur-sm"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <p className="text-xs md:text-sm flex items-center gap-2">
          <span className="text-muted-foreground">Contract:</span>
          <code className="bg-blue-500/10 px-2 py-1 rounded text-blue-300">
            {shortenAddress(metadata?.contract.address)}
          </code>
        </p>

        <p className="text-xs md:text-sm flex items-center gap-2">
          <span className="text-muted-foreground">Token ID:</span>
          <code className="bg-purple-500/10 px-2 py-1 rounded text-purple-300">{shortenTokenId(tokenId)}</code>
        </p>
      </motion.div>
    </motion.div>
  );
};

// Helper function to shorten addresses for display
const shortenAddress = (address?: string) => {
  if (!address) return "Unknown";
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};

// Helper function to shorten token IDs if they're very long
const shortenTokenId = (tokenId: string) => {
  if (tokenId.length > 16) {
    return `${tokenId.substring(0, 8)}...${tokenId.substring(tokenId.length - 4)}`;
  }
  return tokenId;
};

export default ItemBasicInfoDisplay;

function ItemInfoDisplay({ metadata }: { metadata?: BasicMetadata }) {
  return (
    <div className="space-y-4">
      <p className="text-muted-foreground text-sm font-medium">About NFT</p>

      <DisplayDescription description={metadata?.description} />

      <DisplayTraits traits={metadata?.raw.metadata.attributes} />
    </div>
  );
}

function DisplayDescription({ description }: { description?: string }) {
  const [expanded, setExpanded] = useState(false);

  if (!description) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={becomeVisible}
        className="bg-card/70 backdrop-blur-sm p-4 rounded-lg border border-blue-400/20"
      >
        <h3 className="text-lg font-bold mb-2">Description</h3>
        <p className="text-muted-foreground italic">No description provided for this NFT.</p>
      </motion.div>
    );
  }

  const isLongDescription = description.length > 150;
  const displayText = !expanded && isLongDescription ? `${description.substring(0, 150)}...` : description;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={becomeVisible}
      className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-4 rounded-lg border border-blue-400/20"
    >
      <h3 className="text-lg font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
        Description
      </h3>

      <p className="text-secondary-foreground leading-relaxed">{displayText}</p>

      {isLongDescription && (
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

function DisplayTraits({ traits }: { traits?: { trait_type: string; value: string }[] }) {
  if (!traits || traits.length === 0)
    return (
      <div>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={becomeVisible}
          className="text-md text-muted-foreground font-medium"
        >
          Traits
        </motion.p>
        <div className="p-4 bg-card/70 backdrop-blur-sm rounded-lg border border-purple-400/20 text-center">
          <p className="text-muted-foreground">No traits available for this NFT</p>
        </div>
      </div>
    );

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
    <div className="space-y-4">
      <motion.div initial="hidden" animate="visible" variants={becomeVisible} className="flex items-center gap-2">
        <p className="text-md text-muted-foreground font-medium">Traits</p>
        <Badge variant="outline" className="bg-blue-500/10 text-blue-300 border-blue-400/30">
          {traits.length} total
        </Badge>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {traits.map((trait, index) => (
          <motion.div
            key={index}
            className={`flex flex-col items-center bg-gradient-to-br ${getTraitColor(
              index
            )} bg-opacity-10 p-4 rounded-lg space-y-2 border border-blue-400/20 hover:shadow-md transition-shadow`}
            initial="hidden"
            animate="visible"
            variants={slideRight}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <p className="text-sm font-medium text-white/70 uppercase tracking-wider">{trait.trait_type}</p>
            <p className="text-xl font-bold text-white">{trait.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// "use client";

// import { BasicMetadata, BasicNFTData } from "@/fetchers/helpers/interfaces";
// import { motion } from "framer-motion";
// import { glowUp } from "./animations";
// import DisplayTraits from "./DisplayTraits";
// import ImgWithFallback from "./ImgWithFallback";
// import { Separator } from "./ui/separator";
// import Image from "next/image";
// import imge from "@/public/imgPlaceholder.jpg";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

// interface InputData extends BasicNFTData {
//   seller: string;
//   metadata?: BasicMetadata;
// }

// const ItemBasicInfoDisplay = ({ data }: { data: InputData }) => {
//   if (!data) return;

//   return (
//     <div className="h-full lg:grid lg:gap-6 lg:grid-cols-3">
//       <div className="lg:col-span-1 grid items-center">
//         <ImgWithFallback imgSrc={data?.metadata?.raw.metadata?.image} style="w-full h-auto rounded-lg" />
//       </div>

//       <div className="lg:col-span-2 space-y-4 overflow-y-scroll">
//         <motion.div className="mt-4 lg:mt-0" initial="hidden" animate="visible" variants={glowUp}>
//           <h1 className="text-3xl font-extrabold">{data?.metadata?.raw.metadata.name || "(Name Not Provided)"}</h1>

//           <p className="text-muted-foreground text-sm mt-1">Listed by {data?.seller}</p>
//         </motion.div>

//         <Separator />

//         <ContractInfoDisplay metadata={data?.metadata} tokenId={data.tokenId} />

//         <Separator />

//         <ItemInfoDisplay metadata={data?.metadata} />
//       </div>
//     </div>
//   );
// };

// const ContractInfoDisplay = ({ metadata, tokenId }: { metadata?: BasicMetadata; tokenId: string }) => {
//   return (
//     <motion.div className="mt-4 space-y-4 lg:mt-0" initial="hidden" animate="visible" variants={glowUp}>
//       <p className="text-muted-foreground text-sm">About Contract</p>

//       <div className="flex gap-2 items-center text-secondary-foreground font-bold">
//         {metadata?.collection?.bannerImageUrl ? (
//           <Image
//             src={imge}
//             width={0}
//             height={0}
//             alt="collection_banner_image"
//             style={{ width: "25px", height: "25px", borderRadius: "25px" }}
//           />
//         ) : (
//           <div className="text-[10px] px-[4px] py-[2px] border border-white rounded-md">{metadata?.contract.symbol}</div>
//         )}

//         <p className="text-lg">
//           {metadata?.collection?.name || metadata?.contract.name || "(Collection dosen't have a name)"}
//         </p>
//       </div>

//       <div className="space-y-2 font-semibold border-2 border-border p-2 rounded-md w-fit">
//         <p className="text-xs md:text-sm">Contract Address: {metadata?.contract.address}</p>

//         <p className="text-xs md:text-sm">Token ID: {tokenId}</p>
//       </div>
//     </motion.div>
//   );
// };

// export default ItemBasicInfoDisplay;

// function ItemInfoDisplay({ metadata }: { metadata?: BasicMetadata }) {
//   return (
//     <div className="space-y-2">
//       <p className="text-muted-foreground text-sm">About NFT</p>

//       <DisplayDescription description={metadata?.description} />

//       <DisplayTraits traits={metadata?.raw.metadata.attributes} />
//     </div>
//   );
// }

// const becomeVisible = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
// };

// function DisplayDescription({ description }: { description?: string }) {
//   return (
//     <motion.div initial="hidden" animate="visible" variants={becomeVisible}>
//       <Accordion type="single" collapsible className="bg-card p-4 rounded-lg">
//         <AccordionItem value="item1">
//           <AccordionTrigger className="text-lg">Description</AccordionTrigger>
//           <AccordionContent>{description ? description : "Description not provided."}</AccordionContent>
//         </AccordionItem>
//       </Accordion>
//     </motion.div>
//   );
// }

// import { becomeVisible, slideRight } from "@/components/animations";
// import { motion } from "framer-motion";

// function DisplayTraits({ traits }: { traits?: { trait_type: string; value: string }[] }) {
//   if (!traits || traits.length === 0)
//     return (
//       <div>
//         <motion.p initial="hidden" animate="visible" variants={becomeVisible} className="text-md text-muted-foreground">
//           Traits
//         </motion.p>
//         <p className="p-4">NFT Traits not provided!</p>
//       </div>
//     );

//   return (
//     <div className="space-y-4">
//       <motion.p initial="hidden" animate="visible" variants={becomeVisible} className="text-md text-muted-foreground">
//         Traits
//       </motion.p>
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//         {traits.map((k, index) => (
//           <motion.div
//             key={index}
//             className="flex flex-col items-center bg-card p-4 rounded-lg space-y-2"
//             initial="hidden"
//             animate="visible"
//             variants={slideRight}
//           >
//             <p className="text-md text-muted-foreground">{k.trait_type}</p>
//             <p className="text-xl font-semibold">{k.value}</p>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
