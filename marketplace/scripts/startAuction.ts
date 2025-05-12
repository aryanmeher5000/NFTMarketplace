// import { ethers } from "ethers";
// import auctionContractABI from "@/lib/auctionContractABI.json";
// import { toast } from "sonner";

// async function auctionScript(nftAddress: string, tokenId: string, minimumPrice: string, endTime: number) {
//   try {
//     if (!window.ethereum) throw new Error("Please install a Ethereum supported wallet to procceed!");
//     const provider = new ethers.BrowserProvider(window.ethereum);
//     const signer = await provider.getSigner();

//     const auctionAddress = process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS;
//     if (!auctionAddress) throw new Error("Provide a valid Listing Contract Address!");

//     const connectAuction = new ethers.Contract(auctionAddress, auctionContractABI.abi, signer);
//     await connectAuction.auctionItem(nftAddress, BigInt(tokenId), endTime, ethers.parseEther(minimumPrice));

//     toast("Transaction to start auction initiated.");
//   } catch (err) {
//     if (err?.data) {
//       const iface = new ethers.Interface(auctionContractABI.abi);
//       try {
//         const decodedError = iface.parseError(err.data);
//         console.log(decodedError);
//         toast(decodedError?.name || "Failed to initialize transaction!");
//       } catch (err) {
//         console.log(err);
//         toast("Failed to initialize transaction!");
//       }
//     }
//   }
// }

// export default auctionScript;
