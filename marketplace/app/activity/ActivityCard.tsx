"use client";

import LoadingSpinner from "@/components/LoadingSpinner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { BasicTransactionData } from "@/fetchers/helpers/interfaces";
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
  } = useWaitForTransactionReceipt({
    hash: data.transactionHash as `0x${string}`,
    chainId: 11155111,
    timeout: 2 * 60 * 1000,
  });

  return (
    <Dialog>
      <DialogTrigger>
        <InformativeTrigger data={data} />
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Transaction Details</DialogTitle>
          <DialogDescription>Details about the transaction on the blockchain</DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-sm text-red-500">Failed to fetch transaction receipt.</div>
        ) : receipt ? (
          <div className="space-y-2 text-sm max-w-sm">
            <p className="truncate">
              <span className="font-semibold text-muted-foreground">Transaction Hash:</span> {receipt.transactionHash}
            </p>
            <p className="truncate">
              <span className="font-semibold text-muted-foreground">Contract Address:</span> {data.nftAddress}
            </p>
            <p className="truncate">
              <span className="font-semibold text-muted-foreground">Token Id:</span> {data.tokenId}
            </p>
            <p>
              <span className="font-semibold text-muted-foreground">From:</span> {receipt.from}
            </p>
            <p>
              <span className="font-semibold text-muted-foreground">To:</span> {receipt.to ?? "Contract Creation"}
            </p>
            <p>
              <span className="font-semibold text-muted-foreground">Block Number:</span> {receipt.blockNumber}
            </p>
            <p>
              <span className="font-semibold text-muted-foreground">Gas Used:</span> {BigInt(receipt.gasUsed).toString()}
            </p>
            <p>
              <span className="font-semibold text-muted-foreground">Cumulative Gas Used:</span>{" "}
              {BigInt(receipt.cumulativeGasUsed).toString()}
            </p>
          </div>
        ) : (
          <div>No transaction data found.</div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default ActivityCard;
