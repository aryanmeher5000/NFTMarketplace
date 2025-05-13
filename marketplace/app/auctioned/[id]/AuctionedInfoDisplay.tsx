"use client";

import DisplayDescription from "@/components/DisplayDescription";
import DisplayTraits from "@/components/DisplayTraits";
import ImgWithFallback from "@/components/ImgWithFallback";
import { Separator } from "@/components/ui/separator";
import { fetchAuctioned } from "@/fetchers/fetchAuctioned";
import { useQuery } from "@tanstack/react-query";
import { ethers } from "ethers";
import { useParams } from "next/navigation";
import { FaEthereum } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";

const AuctionedInfoDisplay = ({ queryKey }: { queryKey: string[] }) => {
  const { id } = useParams<{ id: string }>();
  const { data: auctioned } = useQuery({ queryKey, queryFn: () => fetchAuctioned(id) });

  return (
    <div className="space-y-4">
      <div className="lg:grid lg:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 self-center">
          <ImgWithFallback imgSrc={auctioned?.metadata.raw.metadata.image} style="w-full" />
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="mt-4 lg:mt-0 space-y-4">
            <div>
              <h1 className="text-3xl font-extrabold">{auctioned?.metadata.raw.metadata?.name || "(Name Not Provided)"}</h1>
              <p className="text-sm mt-1 text-muted-foreground">Listed by {"auctioned?.seller"}</p>
            </div>

            <div className="flex gap-2 items-center text-secondary-foreground font-semibold text-xl">
              <HiOutlineCollection />
              <p>{auctioned?.metadata?.collection?.name || "(Collection doesn't have name)"}</p>
            </div>
          </div>

          <Separator orientation="horizontal" />

          <DisplayInfo
            minPrice="1000000000000000000"
            price="1000000000000000000"
            buyer="0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"
          />
          <Separator orientation="horizontal" />

          <DisplayDescription description={"auctioned?.metadata.raw.description"} />
        </div>
      </div>

      <div className="space-y-4">
        <Separator className="my-4 w-full" />

        <DisplayTraits traits={auctioned?.metadata.raw.metadata.attributes} />
      </div>
    </div>
  );
};

function DisplayInfo({ minPrice, price, buyer }: { minPrice: string; price: string; buyer: string }) {
  return (
    <div className="md:flex gap-4 space-y-2 md:space-y-0 flex-wrap">
      <div className="flex flex-col items-center  p-4 font-semibold rounded-lg bg-card space-y-2">
        <p>Auctioned At</p>
        <div className="flex items-center gap-1">
          <p>{ethers.formatEther(price)}</p>
          <FaEthereum />
        </div>
        <p className="font-normal text-xs md:text-sm">{buyer}</p>
      </div>

      <div className="p-4 flex flex-col justify-center items-center bg-card space-y-2 rounded-lg font-semibold">
        <p className="">Min Price</p>
        <div className="flex items-center gap-1">
          <p>{ethers.formatEther(minPrice)}</p>
          <FaEthereum />
        </div>
      </div>
    </div>
  );
}

export default AuctionedInfoDisplay;
