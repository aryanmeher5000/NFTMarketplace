import { ListingData } from "@/fetchers/helpers/interfaces";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { FaEthereum } from "react-icons/fa6";
import { formatEther } from "viem";
import useDelistItem from "@/hooks/useDelistItem";

const DelistItem = ({ listing }: { listing: ListingData }) => {
  const {
    targetAction: delistItem,
    error,
    isPending,
    isSimulating,
    isError,
    isSuccess,
    reset,
  } = useDelistItem(listing.nftAddress, listing.tokenId);
  return (
    <ConfirmationPopupTemplate
      title="Delist This Item"
      buttonText="Delist Item"
      buttonStyle="deleteButton"
      data={listing}
      isSuccess={isSuccess}
      isLoading={isPending}
      isSimulating={isSimulating}
      error={error}
      retryFn={reset}
      MainComponent={
        <div>
          <div className="flex items-center justify-center font-bold text-xl">
            <p>{formatEther(BigInt(listing.price))} </p>
            <FaEthereum />
          </div>

          <Separator className="my-4" />

          <Button className="baseButton deleteButton w-full" onClick={delistItem} disabled={isPending || isError}>
            Delist This Item
          </Button>
        </div>
      }
    />
  );
};

export default DelistItem;
