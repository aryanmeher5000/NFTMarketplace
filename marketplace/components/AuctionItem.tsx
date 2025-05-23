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
  data: { nftAddress: string; tokenId: string; startingprice: number; endTime: string; metadata?: BasicMetadata };
}) => {
  const { nftAddress, tokenId, startingprice, endTime } = data;
  const nftPrice = parseEther(startingprice.toString()).toString();
  const {
    targetAction: auctionItem,
    isPending,
    isSuccess,
    error,
    reset,
  } = useAuctionItem(nftAddress, tokenId, nftPrice, endTime);

  return (
    <ConfirmationPopupTemplate
      title="List Item on Marketplace"
      data={data}
      buttonText="List Item"
      buttonStyle="sellButton"
      isSuccess={isSuccess}
      isLoading={isPending}
      error={error}
      retryFn={reset}
      MainComponent={
        <>
          <p className="text-lg text-center font-bold">
            <span className="text-muted-foreground text-sm">Listing Price</span>
            {startingprice}
            <FaEthereum className="inline-block" />
          </p>

          <Separator className="my-4" />

          <p>Auction ends on: </p>

          <Separator className="my-4" />

          <Button className="sellButton w-full" onClick={auctionItem} disabled={isPending || !!error}>
            List This Item
          </Button>
        </>
      }
    />
  );
};

export default AuctionItem;
