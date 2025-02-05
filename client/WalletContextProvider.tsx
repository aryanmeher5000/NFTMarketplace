"use client";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import React from "react";
import { toast } from "sonner";

export const WalletContext = React.createContext<{
  address?: string;
  setAddress: React.Dispatch<React.SetStateAction<string | undefined>>;
}>({ address: undefined, setAddress: () => {} });

const WalletContextProvider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const [walletAddress, setWalletAddress] = useState<string | undefined>(undefined);

  // Check if the user was previously logged in and set address if available
  useEffect(() => {
    const hasAddress = Cookies.get("walletAddress");
    if (window.ethereum && typeof hasAddress !== "undefined" && typeof hasAddress === "string") {
      setWalletAddress(hasAddress);
    }
  }, []);

  // Set event listeners
  useEffect(() => {
    if (!window.ethereum) {
      console.warn("Ethereum provider not found");
      return;
    }

    const handleAccountChanged = async () => {
      try {
        const newAccountChainId = await window?.ethereum?.request({ method: "eth_chainId" });
        const allowedChainId = process.env.NEXT_PUBLIC_Allowed_CHAIN_ID;
        if (newAccountChainId !== allowedChainId) {
          setWalletAddress(undefined);
          toast(
            "The chain you are trying to connect is currently not supported by the Marketplace! Please connect to a supported Ethereum Wallet!"
          );
        }
        Cookies.remove("walletAddress");
      } catch (error) {
        console.error("Error fetching chainId:", error);
      }
    };

    const handleAccountDisconnect = () => {
      setWalletAddress(undefined);
      Cookies.remove("walletAddress");
    };

    window.ethereum.on("accountsChanged", handleAccountChanged);
    window.ethereum.on("disconnected", () => setWalletAddress(undefined));

    return () => {
      window?.ethereum?.removeListener("accountsChanged", handleAccountChanged);
      window?.ethereum?.removeListener("disconnected", handleAccountDisconnect);
    };
  }, []);

  // Set walletAddress in cookies when it changes
  useEffect(() => {
    if (walletAddress) Cookies.set("walletAddress", walletAddress);
  }, [walletAddress]);

  return (
    <WalletContext.Provider value={{ address: walletAddress, setAddress: setWalletAddress }}>
      {children}
    </WalletContext.Provider>
  );
};

export default WalletContextProvider;
