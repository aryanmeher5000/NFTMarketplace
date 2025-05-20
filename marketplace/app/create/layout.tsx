"use client";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  // const { isConnected } = useAccount();

  // if (!isConnected) return <WalletNotConnected />;

  return <div>{children}</div>;
};

function WalletNotConnected() {
  return (
    <div className="flex flex-col justify-center items-center">
      <p className="text-2xl font-bold mb-4">Connect your wallet to start listing/auctioning NFTs on the marketplace</p>
      <ConnectButton />
    </div>
  );
}

export default AuthLayout;
