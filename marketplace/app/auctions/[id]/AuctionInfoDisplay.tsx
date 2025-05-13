"use client";

import DisplayTraits from "@/components/DisplayTraits";
import ImgWithFallback from "@/components/ImgWithFallback";
import { Separator } from "@/components/ui/separator";
import { fetchAuction } from "@/fetchers/fetchAuction";
import { useQuery } from "@tanstack/react-query";
import { ethers } from "ethers";
import { useParams, useSearchParams } from "next/navigation";
import { FaEthereum } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";
import Timer from "@/components/Timer";
import DisplayDescription from "@/components/DisplayDescription";

const AuctionInfoDisplay = ({ queryKey }: { queryKey: string[] }) => {
  const { id } = useParams<{ id: string }>();
  const queryParams = useSearchParams();
  const auctionTransactionHash = queryParams.get("auctionTransactionHash");

  const { data: auction } = useQuery({ queryKey, queryFn: () => fetchAuction(id, auctionTransactionHash || "") });

  return (
    <div className="space-y-4">
      <div className="lg:grid lg:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 self-center">
          <ImgWithFallback imgSrc={auction?.metaData.raw.metadata.image} style="w-full" />
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="mt-4 lg:mt-0 space-y-4">
            <div>
              <h1 className="text-3xl font-extrabold">{auction?.metaData.raw.metadata?.name || "(Name Not Provided)"}</h1>
              <p className="text-sm mt-1 text-muted-foreground">Listed by {auction?.seller}</p>
            </div>

            <div className="flex gap-2 items-center text-secondary-foreground font-semibold text-xl">
              <HiOutlineCollection />
              <p>{auction?.metaData.collection?.name || "(Collection doesn't have name)"}</p>
            </div>
          </div>

          <Separator orientation="horizontal" />

          <DisplayInfo
            minPrice="1000000000000000000"
            highestBid="1000000000000000000"
            highestBidder="0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"
          />
          <Separator orientation="horizontal" />

          {auction && (
            <div className="flex flex-col gap-4 md:flex-row">
              {/* <BidOnNFT
                nftAddress={auction?.nftAddress}
                tokenId={auction.tokenId}
                minimumPrice={auction?.minimumPrice}
                highestBid={auction?.highestBid}
              /> */}
              <Timer targetTime={parseInt(auction.endTime)} />
            </div>
          )}

          <DisplayDescription description={auction?.metaData.description} />
        </div>
      </div>

      <div className="space-y-4">
        <Separator className="my-4 w-full" />

        <DisplayTraits traits={auction?.metaData.raw.metadata.attributes} />
      </div>
    </div>
  );
};

// function BidOnNFT({
//   nftAddress,
//   tokenId,
//   minimumPrice,
//   highestBid,
// }: {
//   nftAddress: string;
//   tokenId: string;
//   minimumPrice: string;
//   highestBid: string;
// }) {
//   const bidAmountRef = useRef<HTMLInputElement>(null);

//   async function handleBidCreation() {
//     const bidAmount = bidAmountRef.current?.value;
//     if (!bidAmount || bidAmount === "0") return;
//     await bidScript(nftAddress, tokenId, bidAmount);
//   }
//   return (
//     <div className="space-y-2">
//       <div className="p-4 bg-card rounded-lg  gap-4 flex flex-col items-center">
//         <div className="flex items-center text-3xl text-secondary-foreground font-bold gap-2">
//           <p>{ethers.formatEther("3000000000000000000")}</p>
//           <FaEthereum />
//         </div>
//         <ReusableDialogBox
//           title="Bid on NFT?"
//           DialogTriggerButton={<Button className="w-40 flex items-center gap-2">Bid on NFT</Button>}
//           Component={
//             <div className="space-y-2">
//               <p>Enter Bidding Amount</p>
//               <div className="flex items-center gap-2">
//                 <Input className="w-[150px]" type="text" placeholder="ex: 1.0" ref={bidAmountRef} />
//                 <FaEthereum />
//               </div>
//               <p className="text-sm text-muted-foreground">Min Bid Increment 5%</p>
//               <p className="text-sm font-semibold">Current Highest: {ethers.formatEther(highestBid)}</p>
//               <p className="text-sm font-semibold">Minimum Price: {ethers.formatEther(minimumPrice)}</p>
//             </div>
//           }
//           Buttons={<Button onClick={handleBidCreation}>Bid on NFT</Button>}
//         />
//         <p className="text-sm text-muted-foreground">(Min Bid Increment: 5%)</p>
//       </div>
//     </div>
//   );
// }

function DisplayInfo({
  minPrice,
  highestBid,
  highestBidder,
}: {
  minPrice: string;
  highestBid?: string;
  highestBidder?: string;
}) {
  return (
    <div className="md:flex gap-4 space-y-2 md:space-y-0 flex-wrap">
      {highestBidder && highestBid && (
        <div className="flex flex-col items-center  p-4 font-semibold rounded-lg bg-card space-y-2">
          <p>Highest Bid</p>
          <div className="flex items-center gap-1">
            <p>{ethers.formatEther(highestBid)}</p>
            <FaEthereum />
          </div>
          <p className="font-normal text-xs md:text-sm">{highestBidder}</p>
        </div>
      )}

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

export default AuctionInfoDisplay;
