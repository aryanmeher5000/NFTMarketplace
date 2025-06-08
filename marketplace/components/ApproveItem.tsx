import { BasicMetadata } from "@/fetchers/helpers/interfaces";
import useApproveItem from "@/hooks/useApproveItem";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

const ApproveItem = ({
  data,
  contractToApprove,
}: {
  data: { nftAddress: string; tokenId: string; metadata?: BasicMetadata };
  contractToApprove: "listing" | "auction";
}) => {
  const { nftAddress, tokenId } = data;
  const { approveItem, isPending, isSuccess, error, reset } = useApproveItem(nftAddress, tokenId, contractToApprove);

  return (
    <ConfirmationPopupTemplate
      title="List Item on Marketplace"
      data={data}
      buttonText={contractToApprove === "listing" ? "Approve for Listing" : "Approve for Auction"}
      buttonStyle="sellButton"
      isSuccess={isSuccess}
      isLoading={isPending}
      error={error}
      retryFn={reset}
      MainComponent={
        <>
          <p className="text-center font-bold">
            Grant permission to the marketplace to manage this NFT. This approval does not transfer ownership, but allows the
            marketplace to transfer the NFT on your behalf if it is sold or auctioned successfully.
          </p>

          <Separator className="my-4" />

          <Button className="buyButton w-full" onClick={approveItem} disabled={isPending || !!error}>
            Approve This Item for {contractToApprove}
          </Button>
        </>
      }
    />
  );
};

export default ApproveItem;
