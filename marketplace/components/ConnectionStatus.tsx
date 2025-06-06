"use client";

import useConnectSignUser from "@/hooks/useConnectSignUser";
import useDisconnectUser from "@/hooks/useDisconnectUser";
import braveWalletLogo from "@/public/braveWalletLogo.png";
import coinbaseWalletLogo from "@/public/coinbaseWalletLogo.png";
import injectedWalletLogo from "@/public/injectedWalletLogo.png";
import metamaskLogo from "@/public/metamaskLogo.png";
import walletConnectLogo from "@/public/walletConnectLogo.png";
import Image, { StaticImageData } from "next/image";
import { useAccount, useConnect } from "wagmi";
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

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="connectButton">Connect</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader className="items-center">
          <DialogTitle>Connect Wallet & Sign Message</DialogTitle>
          <DialogDescription>Connect wallet and sign a message so that we know its you!</DialogDescription>
        </DialogHeader>

        {isConnected && address ? <ConnectionInfo address={address} /> : <Connection />}
      </DialogContent>
    </Dialog>
  );
};

function Connection() {
  const { connectors } = useConnect();
  const { connectAndSignIn, isLoading, error } = useConnectSignUser();

  return (
    <div className="grid grid-cols-2 gap-4">
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        connectors.map((option) => {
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
        })
      )}

      <p className="text-center text-red-500 text-sm">{error}</p>
    </div>
  );
}

function ConnectionInfo({ address }: { address: `0x${string}` }) {
  const { disconnectUser, isLoading, error } = useDisconnectUser();

  return (
    <>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="flex flex-col items-center justify-center">
          <p>{address}</p>
          <Button>
            <LogOut /> Disconnect
          </Button>
        </div>
      )}
    </>
  );
}

export default ConnectionStatus;
