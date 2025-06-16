import { BasicMetadata } from "@/fetchers/helpers/interfaces";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { parseEther } from "viem";
import { FaEthereum } from "react-icons/fa6";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import useAuctionItem from "@/hooks/useAuctionItem";

const AuctionItem = ({
  data,
}: {
  data: { nftAddress: string; tokenId: string; startingPrice: string; endTime: string; metadata?: BasicMetadata };
}) => {
  const { nftAddress, tokenId, startingPrice, endTime } = data;
  const nftPrice = parseEther(startingPrice.toString()).toString();
  const {
    targetAction: auctionItem,
    isPending,
    isSimulating,
    isSuccess,
    error,
    reset,
  } = useAuctionItem(nftAddress, tokenId, nftPrice, endTime);
  const auctionEndDate = new Date(parseInt(endTime) * 1000);

  return (
    <ConfirmationPopupTemplate
      title="Auction Item on Marketplace"
      data={data}
      buttonText="Auction Item"
      buttonStyle="sellButton"
      isSuccess={isSuccess}
      isSimulating={isSimulating}
      isLoading={isPending}
      error={error}
      retryFn={reset}
      MainComponent={
        <>
          <p className="text-lg text-center font-bold">
            <span className="text-muted-foreground text-sm">Listing Price: </span>
            {startingPrice}
            <FaEthereum className="inline-block" />
          </p>

          <Separator className="my-4" />

          <p className="text-center text-sm font-semibold">Auction ends on: {auctionEndDate.toLocaleString()}</p>

          <Separator className="my-4" />

          <Button className="sellButton w-full" onClick={auctionItem} disabled={isPending || !!error}>
            Auction This Item
          </Button>
        </>
      }
    />
  );
};

export default AuctionItem;
