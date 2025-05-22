"use client";

import ConnectWallet from "@/components/ConnectWallet";
import { useAccount } from "wagmi";

const LayoutHelper = ({ children, userAddress }: { children: React.ReactNode; userAddress: `0x${string}` }) => {
  const { isConnected, address } = useAccount();

  if (!isConnected || !userAddress) return <ConnectWallet isPopUp={false} />;
  if (address !== userAddress) return <p className="text-center p-4 text-red-500">Unothorized Access!</p>;

  return <>{children}</>;
};

export default LayoutHelper;
