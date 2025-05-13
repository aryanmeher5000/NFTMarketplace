"use client";

import { fetchSold } from "@/fetchers/fetchSold";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { glowUp } from "@/components/animations";
import DisplayDescription from "@/components/DisplayDescription";
import DisplayTraits from "@/components/DisplayTraits";
import ImgWithFallback from "@/components/ImgWithFallback";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { FaEthereum } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";

const SoldInfoDisplay = ({ queryKey }: { queryKey: string[] }) => {
  const { id } = useParams<{ id: string }>();
  const { data: sold } = useQuery({ queryKey, queryFn: () => fetchSold(id) });

  return (
    <div className="space-y-4">
      <div className="lg:grid lg:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ImgWithFallback imgSrc={sold?.metadata.raw.metadata.image} style="w-full" />
        </div>

        <div className="lg:col-span-2 space-y-4">
          <motion.div className="mt-4 lg:mt-0 space-y-4" initial="hidden" animate="visible" variants={glowUp}>
            <div>
              <h1 className="text-3xl font-extrabold">{sold?.metadata.raw.metadata.name || "(Name Not Provided)"}</h1>
              <p className="text-muted-foreground text-sm mt-1">Listed by {sold?.seller}</p>
            </div>
            <div className="flex gap-2 items-center text-secondary-foreground font-semibold text-xl">
              <HiOutlineCollection />
              <p>{sold?.metadata?.collection?.name || "(Collection dosen't have a name)"}</p>
            </div>
          </motion.div>

          <Separator orientation="horizontal" />

          <div className="p-4 space-y-2 bg-card rounded-lg">
            <p>Sold To: </p>
            <p className="text-xs md:text-lg">{sold?.buyer}</p>
            <div className="flex items-center gap-2 font-semibold text-lg">
              <p>Sold For:</p>
              <p>{sold?.nftPrice}</p>
              <FaEthereum />
            </div>
          </div>

          <Separator orientation="horizontal" />

          <DisplayDescription description={sold?.metadata.description} />
        </div>
      </div>

      <div className="space-y-4">
        <Separator className="my-4 w-full" />

        <DisplayTraits traits={sold?.metadata.raw.metadata.attributes} />
      </div>
    </div>
  );
};

export default SoldInfoDisplay;
