"use client";
import { glowUp } from "@/components/animations";
import DisplayDescription from "@/components/DisplayDescription";
import DisplayTraits from "@/app/components/DisplayTraits";
import ImgWithFallback from "@/components/ImgWithFallback";
import { Separator } from "@/components/ui/separator";
import { Listing } from "@/fetching/helpers/interfaces";
import { motion } from "framer-motion";
import { FaEthereum } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";

const NFTSold = ({ listing }: { listing?: Listing }) => {
  return (
    <div className="space-y-4">
      <div className="lg:grid lg:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ImgWithFallback imgSrc={listing?.metadata.raw.metadata.image} style="w-full" />
        </div>

        <div className="lg:col-span-2 space-y-4">
          <motion.div className="mt-4 lg:mt-0 space-y-4" initial="hidden" animate="visible" variants={glowUp}>
            <div>
              <h1 className="text-3xl font-extrabold">
                {listing?.metadata.raw.metadata.name ? listing?.metadata.raw.metadata.name : "(Name Not Provided)"}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">Listed by {listing?.seller}</p>
            </div>
            <div className="flex gap-2 items-center text-secondary-foreground font-semibold text-xl">
              <HiOutlineCollection />
              <p>
                {listing?.metadata.raw.contract.name
                  ? listing?.metadata.raw.contract.name
                  : "(Collection dosen't have a name)"}
              </p>
            </div>
          </motion.div>

          <Separator orientation="horizontal" />

          <div className="p-4 space-y-2 bg-card rounded-lg">
            <p>Sold To: </p>
            <p className="text-xs md:text-lg">000000000000000000000000000000000000000000 </p>
            <div className="flex items-center gap-2 font-semibold text-lg">
              <p>Sold For:</p>
              <p>10</p>
              <FaEthereum />
            </div>
          </div>

          <Separator orientation="horizontal" />

          <DisplayDescription description={listing?.metadata.raw.description} />
        </div>
      </div>

      <div className="space-y-4">
        <Separator className="my-4 w-full" />

        <DisplayTraits traits={listing?.metadata.raw.metadata.attributes} />
      </div>
    </div>
  );
};

export default NFTSold;
