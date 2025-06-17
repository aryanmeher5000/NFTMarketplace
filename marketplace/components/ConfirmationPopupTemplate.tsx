import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { BasicMetadata } from "@/fetchers/helpers/interfaces";
import errorIndicator from "@/public/errorIndicator.png";
import successIndicator from "@/public/successTickMark.png";
import processingIndicator from "@/public/processing.png";
import simulatingIndicator from "@/public/simulatingTransaction.png";
import Image from "next/image";
import React from "react";
import { useAccount } from "wagmi";
import ConnectWallet from "./ConnectWallet";
import ImgWithFallback from "./ImgWithFallback";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

interface InputData {
  nftAddress: string;
  tokenId: string;
  metadata?: BasicMetadata;
}

interface InputProps<T extends InputData> {
  data: T;
  title: string;
  buttonText: string;
  buttonStyle: "buyButton" | "sellButton" | "updateButton" | "deleteButton";
  MainComponent: React.ReactNode;
  retryFn: () => void;
  isSuccess: boolean;
  error: Error | null;
  isLoading?: boolean;
  isSimulating?: boolean;
}

function ConfirmationPopupTemplate<T extends InputData>({
  data: { nftAddress, tokenId, metadata },
  title,
  buttonText,
  buttonStyle,
  MainComponent,
  retryFn,
  isSuccess,
  error,
  isLoading = false,
  isSimulating = false,
}: InputProps<T>) {
  const { isConnected } = useAccount();

  const getDialogContent = () => {
    if (!isConnected) {
      return {
        title: "Connect Your Wallet",
        content: <ConnectWallet isPopUp={true} />,
      };
    }

    if (isSuccess) {
      return {
        title: "Transaction Successful",
        content: <SuccessIndicator />,
      };
    }

    if (error) {
      return {
        title: "Transaction Failed",
        content: <ErrorIndicator error={error} retryFn={retryFn} />,
      };
    }

    if (isLoading) {
      return {
        title: "Transaction Processing",
        content: <LoadingIndicator />,
      };
    }

    if (isSimulating) {
      return {
        title: "Simulating Contract",
        content: <SimulationIndicator />,
      };
    }

    return {
      title,
      content: (
        <PopupContent
          metadata={metadata}
          MainComponent={MainComponent}
          nftAddress={nftAddress}
          tokenId={tokenId}
          inclWarning
        />
      ),
    };
  };

  const dialogContent = getDialogContent();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className={`baseButton ${buttonStyle} w-full`}>{buttonText}</Button>
      </DialogTrigger>

      <DialogContent onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="text-center mb-4">{dialogContent.title}</DialogTitle>
        </DialogHeader>

        {dialogContent.content}
      </DialogContent>
    </Dialog>
  );
}

export function PopupContent({
  nftAddress,
  tokenId,
  metadata,
  MainComponent,
  inclWarning = true,
}: {
  nftAddress: string;
  tokenId: string;
  metadata?: BasicMetadata;
  MainComponent: React.ReactNode;
  inclWarning?: boolean;
}) {
  return (
    <div className="w-full space-y-4">
      <div className="flex gap-4 w-full">
        <ImgWithFallback imgSrc={metadata?.raw.metadata.image} style="rounded-md w-[140px] h-[140px]" />

        <div className="flex flex-col justify-center gap-2">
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

          <p className="text-xs bg-blue-500/10 px-2 py-1 rounded text-blue-300 max-w-44 md:max-w-full truncate">
            {nftAddress}
          </p>

          <Separator />

          <p className="text-xs max-w-full truncate">
            Token ID:{" "}
            <span className="font-bold bg-purple-500/10 px-2 py-1 rounded text-purple-300 truncate">{tokenId}</span>
          </p>
        </div>
      </div>

      <Separator className="my-4" />

      {MainComponent}

      {inclWarning && (
        <>
          <Separator />
          <p className="text-center text-xs mt-2 text-muted-foreground">
            This action is irreversible and requires a transaction fee in ETH. If you close this window, you can track the
            transaction status via your wallet or the Activity tab.
          </p>
        </>
      )}
    </div>
  );
}

function SuccessIndicator() {
  return (
    <div className="w-full flex flex-col justify-center items-center text-center gap-4">
      <Image src={successIndicator} alt="Success" width={150} height={150} />
      <h1 className="font-semibold text-2xl text-green-600">Transaction Successful!</h1>
      <p className="text-muted-foreground max-w-md">
        Your transaction has been successfully processed and confirmed on the blockchain. You can view the details in your
        wallet or the Activity tab.
      </p>
    </div>
  );
}

function LoadingIndicator() {
  return (
    <div className="w-full flex flex-col justify-center items-center text-center gap-4 py-8">
      <Image
        src={processingIndicator}
        alt="Processing animation"
        width={150}
        height={150}
        className="animate-spin ease-in-out"
        style={{ animationDuration: "2s" }}
        priority
      />
      <h1 className="font-semibold text-2xl text-green-600">Your Transaction is being Processed</h1>
      <p className="text-muted-foreground text-sm">Please wait, this may take a few seconds...</p>
    </div>
  );
}

function SimulationIndicator() {
  return (
    <div
      className="w-full flex flex-col items-center justify-center text-center gap-6 py-12 px-4"
      role="status"
      aria-live="polite"
    >
      <Image src={simulatingIndicator} alt="Simulating Contract" width={150} height={150} />
      <h1 className="text-2xl font-bold text-green-600">Simulating Your Transaction...</h1>
      <p className="text-sm text-muted-foreground">
        Simulating smart contract execution to detect any errors or potential reverts. This may take a few seconds...
      </p>
    </div>
  );
}

function ErrorIndicator({ error, retryFn }: { error: Error; retryFn: () => void }) {
  return (
    <div className="w-full flex flex-col justify-center items-center text-center gap-4 ">
      <Image src={errorIndicator} alt="Error" width={150} height={150} />
      <h1 className="font-semibold text-2xl text-red-600">Transaction Failed</h1>

      <div className="text-muted-foreground max-w-md space-y-2">
        <p>Unfortunately, your transaction could not be completed!</p>

        {error.message && (
          <p className="text-xs text-red-600 mt-1 break-words text-center">
            {error.message.length > 121 ? error.message.slice(0, 120) : error.message}
          </p>
        )}
      </div>

      <Button onClick={retryFn} className="baseButton sellButton">
        Try Again
      </Button>
    </div>
  );
}

export default ConfirmationPopupTemplate;
