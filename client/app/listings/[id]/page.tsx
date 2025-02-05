"use client";
import DisplayDescription from "@/components/DisplayDescription";
import DisplayNFTImage from "@/components/DisplayNFTImage";
import DisplayTraits from "@/components/DisplayTraits";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ethers } from "ethers";
import { motion } from "framer-motion";
import { FaEthereum } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";

const glowUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

const slideUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut", delay: 0.1 } },
};

const NFTListing = () => {
  return (
    <div className="space-y-4">
      <div className="lg:grid lg:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <DisplayNFTImage />
        </div>
        <div className="lg:col-span-2 space-y-4">
          <motion.div className="mt-4 lg:mt-0 space-y-4" initial="hidden" animate="visible" variants={glowUp}>
            <div>
              <h1 className="text-3xl font-extrabold">Bored Ape #4902</h1>
              <p className="text-muted-foreground">Owned by Pappya</p>
            </div>
            <div className="flex gap-2 items-center text-secondary-foreground font-semibold text-xl">
              <HiOutlineCollection />
              <p>Yacht Club Collection</p>
            </div>
          </motion.div>

          <Separator className="w-full" />

          <p className="text-muted-foreground font-bold text-sm md:text-md">
            CreatedBy: 0xc0ffee254729296a45a3885639AC7E10F9d54979
          </p>

          <Separator orientation="horizontal" />

          <BuyNFT nftPrice="3000000000000000000" />

          <DisplayDescription description="This NFT is part of the famous Bored Ape Yacht Club collection." />
        </div>
      </div>

      <div className="space-y-4">
        <Separator className="my-4 w-full" />

        <DisplayTraits
          traits={[
            { trait_type: "Background", value: "Yellow" },
            { trait_type: "Fur", value: "Brown" },
            { trait_type: "Eyes", value: "Laser" },
            { trait_type: "Clothing", value: "Tuxedo" },
          ]}
        />
      </div>
    </div>
  );
};

function BuyNFT({ nftPrice }: { nftPrice: string }) {
  return (
    <motion.div className=" space-y-2" initial="hidden" animate="visible" variants={glowUp}>
      <p className="text-md text-muted-foreground">NFT Price</p>
      <div className="p-4 bg-card rounded-lg w-fit flex flex-col gap-2 items-center">
        <motion.div
          className="flex items-center text-3xl text-secondary-foreground font-bold gap-2"
          initial="hidden"
          animate="visible"
          variants={slideUp}
        >
          <p>{ethers.formatEther(nftPrice)}</p>
          <FaEthereum />
        </motion.div>
        <Button className="w-40 gap-2">Buy NFT</Button>
      </div>
    </motion.div>
  );
}

export default NFTListing;
