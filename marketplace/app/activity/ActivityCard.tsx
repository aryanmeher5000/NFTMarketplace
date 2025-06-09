"use client";

import { PopupContent } from "@/components/ConfirmationPopupTemplate";
import ErrorMessage from "@/components/ErrorMessage";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { BasicTransactionData } from "@/fetchers/helpers/interfaces";
import useGetNFTMetadata from "@/hooks/useGetNFTMetadata";
import { useWaitForTransactionReceipt } from "wagmi";

const InformativeTrigger = ({ data }: { data: BasicTransactionData }) => {
  const date = new Date(Number(data.blockTimestamp) * 1000);

  return (
    <div className="bg-card rounded-md p-4 space-y-2 border border-border cursor-pointer text-left">
      <p className="text-sm font-semibold truncate">
        <span className="text-muted-foreground">Transaction Hash:</span> {data.transactionHash}
      </p>
      <p className="text-sm truncate">
        <span className="text-muted-foreground">Contract Address:</span> {data.nftAddress}
      </p>
      <p className="text-sm truncate">
        <span className="text-muted-foreground">Token Id:</span> {data.tokenId}
      </p>
      <p className="text-sm truncate">
        <span className="text-muted-foreground">Executed On:</span> {date.toDateString()}
      </p>
    </div>
  );
};

function ActivityCard({ data }: { data: BasicTransactionData }) {
  const {
    data: receipt,
    error,
    isLoading,
    refetch,
  } = useWaitForTransactionReceipt({
    hash: data.transactionHash as `0x${string}`,
    timeout: 2 * 60 * 1000,
  });

  const { data: metadata } = useGetNFTMetadata(data.nftAddress, data.tokenId);

  let MainComponent;

  if (isLoading) MainComponent = <LoadingSpinner loadingText="Loading transaction details..." />;
  else if (error) MainComponent = <ErrorMessage message={error.message} refetch={refetch} />;
  else if (receipt)
    MainComponent = (
      <div className="space-y-2 text-sm max-w-44 md:max-w-md">
        <p className="truncate">
          <span className="font-semibold text-muted-foreground">Transaction Hash:</span> {receipt.transactionHash}
        </p>
        <p>
          <span className="font-semibold text-muted-foreground">Block Number:</span>{" "}
          {receipt.blockNumber?.toString() ?? "N/A"}
        </p>
        <p>
          <span className="font-semibold text-muted-foreground">Gas Used:</span>{" "}
          {receipt.gasUsed ? BigInt(receipt.gasUsed).toString() : "N/A"}
        </p>
        <p>
          <span className="font-semibold text-muted-foreground">Cumulative Gas Used:</span>{" "}
          {receipt.cumulativeGasUsed ? BigInt(receipt.cumulativeGasUsed).toString() : "N/A"}
        </p>
      </div>
    );
  else MainComponent = <div className="text-sm text-muted-foreground">No transaction data found.</div>;

  return (
    <Dialog>
      <DialogTrigger>
        <InformativeTrigger data={data} />
      </DialogTrigger>

      <DialogContent>
        <DialogHeader className="w-full text-center">
          <DialogTitle>Transaction Details</DialogTitle>
          <DialogDescription>Details about the transaction on the blockchain</DialogDescription>
        </DialogHeader>

        <PopupContent
          nftAddress={data.nftAddress}
          tokenId={data.tokenId}
          metadata={metadata}
          inclWarning={false}
          MainComponent={MainComponent}
        />
      </DialogContent>
    </Dialog>
  );
}

export default ActivityCard;
