import Image from "next/image";
import walletNotConnected from "@/public/connectWallet.png";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Button } from "./ui/button";

const ConnectWallet = ({ isPopUp = false }: { isPopUp: boolean }) => {
  const msgHeight = isPopUp ? "" : "h-[calc(100vh - 150px)]";
  return (
    <div className={`${msgHeight} w-full flex flex-col justify-center items-center text-center gap-4 px-4 py-8`}>
      <Image src={walletNotConnected} alt="Wallet Not Connected" width={225} height={225} className="mb-4" />
      <h1 className="font-semibold text-2xl">Wallet not connected</h1>
      <p className="text-muted-foreground max-w-md">
        To continue, please connect your wallet. This ensures a secure and personalized experience.
      </p>
      <Button>Connect</Button>
    </div>
  );
};

export default ConnectWallet;
