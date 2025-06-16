import { BasicMetadata } from "@/fetchers/helpers/interfaces";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { FaEthereum } from "react-icons/fa6";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import useRelistItem from "@/hooks/useRelistItem";

const RelistItem = ({
  data,
}: {
  data: { nftAddress: string; tokenId: string; price: string; metadata?: BasicMetadata };
}) => {
  const { nftAddress, tokenId, price } = data;
  const { targetAction: relistItem, isPending, isSimulating, isSuccess, error, reset } = useRelistItem(nftAddress, tokenId);

  return (
    <ConfirmationPopupTemplate
      title="Relist Item on Marketplace"
      data={data}
      buttonText="Relist Item"
      buttonStyle="sellButton"
      isSuccess={isSuccess}
      isLoading={isPending}
      isSimulating={isSimulating}
      error={error}
      retryFn={reset}
      MainComponent={
        <>
          <p className="text-lg text-center font-bold">
            <span className="text-muted-foreground text-sm">Relisting Price</span>
            {price}
            <FaEthereum className="inline-block" />
          </p>

          <Separator className="my-4" />

          <Button className="sellButton w-full" onClick={relistItem} disabled={isPending || !!error}>
            Relist This Item
          </Button>
        </>
      }
    />
  );
};

export default RelistItem;
