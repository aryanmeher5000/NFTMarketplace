// import { ethers } from "ethers";
// import auctionContractABI from "@/lib/auctionContractABI.json";
// import { toast } from "sonner";

// async function cancelAuction(nftAddress: string, tokenId: string) {
//   try {
//     if (!window.ethereum) throw new Error("Please install a Ethereum supported wallet to procceed!");
//     const provider = new ethers.BrowserProvider(window.ethereum);
//     const signer = await provider.getSigner();

//     const auctionAddress = process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS;
//     if (!auctionAddress) throw new Error("Provide a valid Listing Contract Address!");

//     const connectListing = new ethers.Contract(auctionAddress, auctionContractABI.abi, signer);

//     await connectListing.cancelAuction(nftAddress, BigInt(tokenId));
//     toast("Transaction to Cancel Auction initiated.");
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

// export default cancelAuction;
