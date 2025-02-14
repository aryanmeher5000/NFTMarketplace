"use client";
import { glowUp, slideUp } from "@/components/animations";
import DisplayDescription from "@/components/DisplayDescription";
import DisplayTraits from "@/app/components/DisplayTraits";
import ImgWithFallback from "@/components/ImgWithFallback";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Listing } from "@/fetching/helpers/interfaces";
import { ethers } from "ethers";
import { motion } from "framer-motion";
import { FaEthereum } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";
import ErrorMessage from "@/components/ErrorMessage";

const NFTListing = ({ listing }: { listing: Listing | null }) => {
  if (!listing) return <ErrorMessage />;

  return (
    <div className="space-y-4">
      <div className="lg:grid lg:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ImgWithFallback imgSrc={listing?.metadata.raw.metadata?.image} style="w-full" />
        </div>

        <div className="lg:col-span-2 space-y-4">
          <motion.div className="mt-4 lg:mt-0 space-y-4" initial="hidden" animate="visible" variants={glowUp}>
            <div>
              <h1 className="text-3xl font-extrabold">{listing?.metadata.raw.metadata?.name || "(Name Not Provided)"}</h1>
              <p className="text-muted-foreground text-sm mt-1">Listed by {listing?.seller}</p>
            </div>
            <div className="flex gap-2 items-center text-secondary-foreground font-semibold text-xl">
              <HiOutlineCollection />
              <p>{listing?.metadata.raw.contract?.name || "(Collection dosen't have a name)"}</p>
            </div>
          </motion.div>

          <Separator orientation="horizontal" />

          {listing && <BuyNFT nftPrice={listing.price} />}

          <DisplayDescription description={listing?.metadata.raw?.description} />
        </div>
      </div>

      <div className="space-y-4">
        <Separator className="my-4 w-full" />

        <DisplayTraits traits={listing?.metadata.raw.metadata?.attributes} />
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
