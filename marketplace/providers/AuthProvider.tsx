"use client";

import ConnectWallet from "@/components/ConnectWallet";
import { PropsWithChildren } from "react";
import { useAccount } from "wagmi";

const AuthProvider = ({ children }: PropsWithChildren) => {
  const { isConnected } = useAccount();
  if (!isConnected) return <ConnectWallet isPopUp={false} />;

  return <>{children}</>;
};

export default AuthProvider;
