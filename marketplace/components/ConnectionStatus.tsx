"use client";

import useConnectSignUser from "@/hooks/useConnectSignUser";
import useDisconnectUser from "@/hooks/useDisconnectUser";

import braveWalletLogo from "@/public/braveWalletLogo.png";
import coinbaseWalletLogo from "@/public/coinbaseWalletLogo.png";
import injectedWalletLogo from "@/public/injectedWalletLogo.png";
import metamaskLogo from "@/public/metamaskLogo.png";
import walletConnectLogo from "@/public/walletConnectLogo.png";

import Image, { StaticImageData } from "next/image";
import { Connector, CreateConnectorFn, useAccount, useConnect } from "wagmi";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import LoadingSpinner from "./LoadingSpinner";
import { LogOut } from "lucide-react";

const walletLogoMapper: Record<string, StaticImageData> = {
  Injected: injectedWalletLogo,
  MetaMask: metamaskLogo,
  "Coinbase Wallet": coinbaseWalletLogo,
  WalletConnect: walletConnectLogo,
  "Brave Wallet": braveWalletLogo,
};

const ConnectionStatus = () => {
  const { isConnected, address } = useAccount();
  const { connectAndSignIn, isLoading, error } = useConnectSignUser();

  const isAuthenticated = isConnected && !!address && !isLoading;
  const formattedAddress = `${address?.slice(0, 4)}...${address?.slice(-3)}`;

  return (
    <Dialog>
      <DialogTrigger asChild key={isAuthenticated ? "connected" : "disconnected"}>
        <Button className="connectButton">{isAuthenticated ? formattedAddress : "Connect"}</Button>
      </DialogTrigger>

      <DialogContent onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader className="items-center">
          <DialogTitle>{isAuthenticated ? "Wallet Connected & Verified!" : "Connect Wallet & Sign Message"}</DialogTitle>
          <DialogDescription className="text-center">
            {isAuthenticated
              ? "You're fully connected to the Web3 world!"
              : "Please connect your wallet and sign a message to verify your identity."}
          </DialogDescription>
        </DialogHeader>

        {isAuthenticated ? (
          <ConnectionInfo formattedAddress={formattedAddress!} />
        ) : (
          <ConnectionOptions connectAndSignIn={connectAndSignIn} isLoading={isLoading} error={error} />
        )}
      </DialogContent>
    </Dialog>
  );
};

function ConnectionOptions({
  connectAndSignIn,
  isLoading,
  error,
}: {
  connectAndSignIn: (option: Connector<CreateConnectorFn>) => void;
  isLoading: boolean;
  error: string | null;
}) {
  const { connectors } = useConnect();

  if (isLoading) {
    return <LoadingSpinner loadingText="Connecting..." />;
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {connectors.map((option) => {
        const logo = walletLogoMapper[option.name] ?? injectedWalletLogo;
        return (
          <div
            key={option.id}
            className="flex flex-col items-center cursor-pointer transition bg-option hover:bg-option-selected rounded-md py-4"
            onClick={() => connectAndSignIn(option)}
          >
            <Image src={logo} alt={`${option.name} logo`} width={40} height={40} />
            <p className="text-sm mt-2">{option.name}</p>
          </div>
        );
      })}

      {error && <p className="col-span-2 text-center text-red-500 text-sm">{error}</p>}
    </div>
  );
}

function ConnectionInfo({ formattedAddress }: { formattedAddress: string }) {
  const { disconnectUser, isLoading, error } = useDisconnectUser();

  return isLoading ? (
    <LoadingSpinner loadingText="Signing Out..." />
  ) : (
    <div className="flex flex-col items-center justify-center">
      <p className="text-muted-foreground text-sm mb-1">Current Address</p>
      <p className="mb-4 font-semibold text-xl">{formattedAddress}</p>
      <Button className="deleteButton" onClick={disconnectUser}>
        <LogOut className="mr-2 h-4 w-4" />
        Disconnect
      </Button>
      {error && <p className="mt-4 text-sm text-center text-red-500">{error.message}</p>}
    </div>
  );
}

export default ConnectionStatus;
