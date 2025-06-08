import ConnectWallet from "@/components/ConnectWallet";
import getUserAddress from "@/lib/getUserAddress";
import DisplayOptions from "./DisplayOptions";
import { Metadata } from "next";

async function Create() {
  const userAddress = await getUserAddress();
  if (!userAddress) return <ConnectWallet isPopUp={false} />;

  return <DisplayOptions />;
}

export default Create;

export const metadata: Metadata = {
  title: "Create Listing & Auction | Art Ocean",
  description: "List your NFTs, start auctions, and manage approvals securely on Art Ocean.",
  keywords: ["create NFT listing", "start NFT auction", "NFT approvals", "Art Ocean marketplace"],
};
