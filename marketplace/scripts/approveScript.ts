// import { ethers } from "ethers";
// import { toast } from "sonner";

// async function approveScript(nftAddress: string, tokenId: string, contractAddress: string) {
//   const minimalABIApproveFunction = ["function approve(address to, uint256 tokenId) external"];

//   try {
//     if (!window.ethereum) throw new Error("Please install a Ethereum supported wallet to procceed!");
//     const provider = new ethers.BrowserProvider(window.ethereum);
//     const signer = await provider.getSigner();

//     const connectERC721 = new ethers.Contract(nftAddress, minimalABIApproveFunction, signer);

//     await connectERC721.approve(contractAddress, BigInt(tokenId));
//     toast("Transaction for approval initiated.");
//   } catch (err) {
//     if (err?.data) {
//       const iface = new ethers.Interface(minimalABIApproveFunction);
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

// export default approveScript;
