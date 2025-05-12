// import { ethers } from "ethers";
// import listingContractABI from "@/lib/listingContractABI.json";
// import { toast } from "sonner";

// async function buyItem(nftAddress: string, tokenId: string, price: string) {
//   try {
//     if (!window.ethereum) throw new Error("Please install a Ethereum supported wallet to procceed!");
//     const provider = new ethers.BrowserProvider(window.ethereum);
//     const signer = await provider.getSigner();

//     const listingAddress = process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS;
//     if (!listingAddress) throw new Error("Provide a valid Listing Contract Address!");

//     const connectListing = new ethers.Contract(listingAddress, listingContractABI.abi, signer);

//     await connectListing.buyItem(nftAddress, BigInt(tokenId), { value: ethers.parseEther(price) });
//     toast("Transaction to buy NFT initialized.");
//   } catch (err) {
//     console.log(err);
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

// export default buyItem;
