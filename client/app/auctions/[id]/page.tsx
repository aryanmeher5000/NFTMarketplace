"use client";
import DisplayDescription from "@/components/DisplayDescription";
import DisplayNFTImage from "@/components/DisplayNFTImage";
import DisplayTraits from "@/app/components/DisplayTraits";
import Timer from "@/app/components/Timer";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ethers } from "ethers";
import { FaEthereum } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";

const Auction = () => {
  return (
    <div className="space-y-4">
      <div className="lg:grid lg:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <DisplayNFTImage />
        </div>
        <div className="lg:col-span-2 space-y-4">
          <div className="mt-4 lg:mt-0 space-y-4">
            <div>
              <h1 className="text-3xl font-extrabold">Bored Ape #4902</h1>
              <p className="text-muted-foreground">Owned by Pappya</p>
            </div>
            <div className="flex gap-2 items-center text-secondary-foreground font-semibold text-xl">
              <HiOutlineCollection />
              <p>Yacht Club Collection</p>
            </div>
          </div>

          <Separator className="w-full" />

          <p className="text-muted-foreground font-bold text-sm md:text-md">
            CreatedBy: 0xc0ffee254729296a45a3885639AC7E10F9d54979
          </p>

          <Separator orientation="horizontal" />

          <div className="flex flex-col gap-4 md:flex-row">
            <BidOnNFT />
            <Timer targetTime={1738825214} />
          </div>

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

function BidOnNFT() {
  return (
    <div className="space-y-2">
      <div className="p-4 bg-card rounded-lg w-fit gap-4 flex flex-col items-center">
        <div className="flex items-center text-3xl text-secondary-foreground font-bold gap-2">
          <p>{ethers.formatEther("3000000000000000000")}</p>
          <FaEthereum />
        </div>
        <Button className="w-40 flex items-center gap-2">Bid on NFT</Button>
        <p className="text-sm text-muted-foreground">(Min Bid Increment: 5%)</p>
      </div>
    </div>
  );
}

export default Auction;
