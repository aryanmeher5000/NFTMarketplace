import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogHeader } from "@/components/ui/dialog";
import ImgWithFallback from "./ImgWithFallback";
import { Button } from "./ui/button";
import { BasicMetadata, BasicNFTData } from "@/fetchers/helpers/interfaces";
import React from "react";
import { Separator } from "./ui/separator";

interface InputData extends BasicNFTData {
  metadata?: BasicMetadata;
}

interface InputProps {
  data: InputData;
  title: string;
  buttonText: string;
  buttonStyle: "buyButton" | "sellButton" | "updateButton" | "deleteButton";
  MainComponent: React.ReactNode;
}

const ConfirmationPopupTemplate = ({
  data: { nftAddress, tokenId, metadata },
  title,
  buttonText,
  buttonStyle,
  MainComponent,
}: InputProps) => {
  console.log(metadata);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="w-full px-2 pb-2">
          <Button className={`baseButton ${buttonStyle} w-full`}>{buttonText}</Button>
        </div>
      </DialogTrigger>

      <DialogContent onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="text-center mb-4">{title}</DialogTitle>
          <Separator />
        </DialogHeader>

        <div className="w-full space-y-4">
          <div className="flex gap-4 w-full">
            <ImgWithFallback imgSrc={metadata?.raw.metadata.image} style="rounded-md w-[140px] h-[140px]" />

            <div className="flex flex-col justify-center gap-2 w-full">
              <p className="text-lg font-bold">{metadata?.raw.metadata.name || "(Unnamed NFT)"}</p>
              <Separator />

              <div className="flex gap-2 items-center">
                {metadata?.collection?.bannerImageUrl ? (
                  <ImgWithFallback imgSrc={metadata.collection.bannerImageUrl} style="w-[32px] h-[32px] rounded-full" />
                ) : (
                  <div className="px-2 py-1 bg-blue-400/20 text-blue-400 font-bold rounded-md text-xs">
                    {metadata?.contract.symbol}
                  </div>
                )}

                <p className="text-sm">{metadata?.collection?.name || metadata?.contract.name || "(Unnamed Collection)"}</p>
              </div>

              <Separator />

              <p className="text-xs bg-blue-500/10 px-2 py-1 rounded text-blue-300 truncate">{nftAddress}</p>

              <Separator />

              <p className="text-xs max-w-full truncate">
                Token ID:{" "}
                <span className="font-bold bg-purple-500/10 px-2 py-1 rounded text-purple-300 truncate">{tokenId}</span>
              </p>
            </div>
          </div>

          <Separator className="my-4" />

          {MainComponent}

          <Separator />

          <p className="text-center text-xs mt-2 text-muted-foreground">
            This action is irreversible and requires a transaction fee in ETH. Please check the Activity tab for real-time
            updates while the transaction is being processed.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmationPopupTemplate;
