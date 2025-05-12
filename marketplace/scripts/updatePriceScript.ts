// import { ethers } from "ethers";
// import listingContractABI from "@/lib/listingContractABI.json";
// import { toast } from "sonner";

// async function updatePriceScript(nftAddress: string, tokenId: string, newPrice: string) {
//   try {
//     if (!window.ethereum) throw new Error("Please install a Ethereum supported wallet to procceed!");
//     const provider = new ethers.BrowserProvider(window.ethereum);
//     const signer = await provider.getSigner();

//     const listingAddress = process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS;
//     if (!listingAddress) throw new Error("Provide a valid Listing Contract Address!");

//     const connectListing = new ethers.Contract(listingAddress, listingContractABI.abi, signer);
//     await connectListing.updateListingPrice(nftAddress, BigInt(tokenId), ethers.parseEther(newPrice));
//     toast("Transaction to Update Price initiated.");
//   } catch (err) {
//     if (err?.data) {
//       const iface = new ethers.Interface(listingContractABI.abi);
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

// export default updatePriceScript;
