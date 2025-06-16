import { BasicMetadata } from "@/fetchers/helpers/interfaces";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import useListItem from "@/hooks/useListItem";
import { parseEther } from "viem";
import { FaEthereum } from "react-icons/fa6";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";

const ListItem = ({ data }: { data: { nftAddress: string; tokenId: string; price: number; metadata?: BasicMetadata } }) => {
  const { nftAddress, tokenId, price } = data;
  const nftPrice = parseEther(price.toString()).toString();
  const {
    targetAction: listItem,
    isPending,
    isSimulating,
    isSuccess,
    error,
    reset,
  } = useListItem(nftAddress, tokenId, nftPrice);

  return (
    <ConfirmationPopupTemplate
      title="List Item on Marketplace"
      data={data}
      buttonText="List Item"
      buttonStyle="sellButton"
      isSuccess={isSuccess}
      isLoading={isPending}
      isSimulating={isSimulating}
      error={error}
      retryFn={reset}
      MainComponent={
        <>
          <p className="text-lg text-center font-bold">
            <span className="text-muted-foreground text-sm">Listing Price: </span>
            {price}
            <FaEthereum className="inline-block" />
          </p>

          <Separator className="my-4" />

          <Button className="sellButton w-full" onClick={listItem} disabled={isPending || !!error}>
            List This Item
          </Button>
        </>
      }
    />
  );
};

export default ListItem;
