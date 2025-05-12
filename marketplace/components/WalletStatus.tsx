"use client";
import { useState, useEffect } from "react";
import useWallet from "@/useWallet";
import { Dialog, DialogHeader, DialogTitle, DialogContent, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { GrConnect } from "react-icons/gr";
import { AiOutlineDisconnect } from "react-icons/ai";
import { toast } from "sonner";
import Cookies from "js-cookie";

const WalletStatus = ({ trigger }: { trigger?: React.ReactElement }) => {
  const { address, setAddress } = useWallet();
  const [hasEthereum, setHasEthereum] = useState(false);

  useEffect(() => {
    setHasEthereum(typeof window !== "undefined" && !!window.ethereum);
  }, []);

  async function connectToWallet() {
    if (!hasEthereum) return toast("No web3 wallet found in your browser!");

    try {
      const accounts = await window?.ethereum?.request({ method: "eth_requestAccounts" });
      if (accounts.length === 0) return toast("Please create an account on wallet to connect!");
      toast("Wallet Connected  🎉");
      setAddress(accounts[0]);
    } catch (error) {
      console.log("Wallet connection failed:", error);
    }
  }

  function disconnectFromWallet() {
    toast("Wallet Disconnected");
    Cookies.remove("walletAddress");
    setAddress(undefined);
  }

  return (
    <Dialog defaultOpen={!trigger}>
      <DialogTrigger>{trigger}</DialogTrigger>
      <DialogContent className="flex flex-col items-center p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">Wallet Status</DialogTitle>
        </DialogHeader>

        <DialogDescription></DialogDescription>

        {!hasEthereum ? (
          <p className="p-4 text-center text-lg">
            Please install a Web3 wallet like MetaMask to shop or list on this marketplace.
          </p>
        ) : address === undefined ? (
          <div className="flex flex-col items-center gap-4">
            <p className="text-4xl p-4 rounded-full cursor-pointer bg-card hover:bg-secondary" onClick={connectToWallet}>
              <GrConnect />
            </p>
            <p className="text-lg font-bold">Connect Wallet</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <p
              className="text-4xl p-4 rounded-full cursor-pointer bg-card hover:bg-secondary text-red-500"
              onClick={disconnectFromWallet}
            >
              <AiOutlineDisconnect />
            </p>
            <p className="text-lg font-bold">Wallet Connected</p>
            <p>
              Wallet Address: {address?.slice(0, 6)}...{address?.slice(-4)}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default WalletStatus;
