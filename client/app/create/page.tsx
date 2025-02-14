// "use client";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import listingContractAbi from "@/lib/listingContractABI.json";
// import nftContractAbi from "@/lib/nftContractABI.json";
// import { ethers } from "ethers";
// import { AlertCircle } from "lucide-react";
// import { FormEvent, useRef, useState } from "react";
// import { FaEthereum } from "react-icons/fa";
// import { toast } from "sonner";
// import { Listing } from "@/models/listing";

// const numericRegex = RegExp(/^\d+$/);

// async function creeateRecord() {
//   "use server";
//   const newListing=await
// }

// export function Create() {
//   return (
//     <div className="grid place-items-center">
//       <Tabs defaultValue="listing" className="">
//         <TabsList className="grid w-full grid-cols-2">
//           <TabsTrigger value="listing">List NFT</TabsTrigger>
//           <TabsTrigger value="auction">Auction NFT</TabsTrigger>
//         </TabsList>

//         <TabsContent value="listing">
//           <Card>
//             <CardHeader>
//               <CardTitle>List NFT</CardTitle>
//               <CardDescription>Fill the below information to list your NFT on the Marketplace.</CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               <CreateListing />
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="auction">
//           <Card>
//             <CardHeader>
//               <CardTitle>Create Auction</CardTitle>
//               <CardDescription>Set up an auction for your NFT with a specified end time.</CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               <CreateAuction />
//             </CardContent>
//           </Card>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }

// function CreateListing() {
//   const [err, setErr] = useState<string>("");
//   const [isLoading, setIsLoading] = useState<boolean>(false);
//   const nftAddressRef = useRef<HTMLInputElement>(null);
//   const nftTokenIdRef = useRef<HTMLInputElement>(null);
//   const nftPriceRef = useRef<HTMLInputElement>(null);

//   async function listNFT(nftAddress: string, tokenId: string, price: string) {
//     let tx;
//     try {
//       const contractAddress = process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS;
//       if (!contractAddress) {
//         throw new Error("Listing contract address is not defined in environment variables.");
//       }

//       const provider = new ethers.BrowserProvider(window.ethereum!);
//       const signer = await provider.getSigner();

//       // Connect to NFT contract (Use the dynamic nftAddress, not hardcoded)
//       const tokenContract = new ethers.Contract(nftAddress, nftContractAbi, signer);

//       toast("Approve marketplace to handle your NFT");
//       const approveTx = await tokenContract.approve(contractAddress, tokenId);
//       await approveTx.wait();

//       // Connect to Listing contract
//       const listingContract = new ethers.Contract(contractAddress, listingContractAbi, signer);

//       tx = await listingContract.listItem(nftAddress, tokenId, ethers.parseEther(price));
//       toast("Liting your NFT");
//       await tx.wait(); // Ensure listing is mined

//       toast("NFT listed.");
//     } catch (err) {
//       console.error("Error listing NFT:", err.message || err);
//       if (err.data) {
//         const iface = new ethers.Interface(listingContractAbi);
//         const decodedError = iface.parseError(err.data);
//         console.error("Decoded error:", decodedError);
//         toast(`Error: ${decodedError?.name}`);
//       }
//     }
//   }

//   function handleListingCreation(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     setIsLoading(true);

//     const nftAddress = nftAddressRef.current?.value;
//     if (nftAddress?.length !== 42) {
//       setIsLoading(false);
//       setErr("Invalid NFT Address!");
//       return;
//     }

//     const tokenId = nftTokenIdRef.current?.value;

//     if (!tokenId || !numericRegex.test(tokenId)) {
//       setIsLoading(false);
//       setErr("Invalid token ID!");
//       return;
//     }

//     const price = nftPriceRef.current?.value;
//     if (!price || numericRegex.test(price)) {
//       setIsLoading(false);
//       setErr("Invalid price!");
//       return;
//     }

//     if (err) setErr("");

//     const nftListing = { nftAddress, tokenId, price };
//     console.log(nftListing);
//     listNFT(nftAddress, tokenId, price);

//     setIsLoading(false);
//   }

//   return (
//     <form className="space-y-2" onSubmit={handleListingCreation} onChange={() => err && setErr("")}>
//       <div className="space-y-1">
//         <Label htmlFor="nftAddress">NFT Address</Label>
//         <Input id="nftAddress" type="text" ref={nftAddressRef} placeholder="ex: 0x000....000" />
//       </div>
//       <div className="space-y-1">
//         <Label htmlFor="tokenId">Token ID</Label>
//         <Input id="tokenId" type="text" ref={nftTokenIdRef} placeholder="ex: 69" />
//       </div>
//       <div className="space-y-1">
//         <Label htmlFor="price">Price</Label>
//         <div className="flex items-center gap-2">
//           <Input id="price" className="w-[150px]" type="text" ref={nftPriceRef} placeholder="ex: 2.0" />
//           <FaEthereum />
//         </div>
//       </div>

//       {err && (
//         <Alert variant="destructive">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{err}</AlertDescription>
//         </Alert>
//       )}

//       <Button type="submit" disabled={isLoading}>
//         Create Listing
//       </Button>
//     </form>
//   );
// }

// function CreateAuction() {
//   const [err, setErr] = useState<string>("");
//   const nftAddressRef = useRef<HTMLInputElement>(null);
//   const nftTokenIdRef = useRef<HTMLInputElement>(null);
//   const startingPriceRef = useRef<HTMLInputElement>(null);
//   const endTimeRef = useRef<HTMLInputElement>(null);

//   async function startAuction() {
//     const contractAddress = process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS;

//     const provider = new ethers.BrowserProvider(window.ethereum!);
//     const signer = await provider.getSigner();
//     const listingContract = new ethers.Contract(contractAddress || "", listingContractAbi, signer);

//     console.log("Starting auction...");
//     const tx = await listingContract.createAuction();
//   }

//   function handleAuctionCreation(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     const nftAddress = nftAddressRef.current?.value;
//     if (nftAddress?.length !== 42) {
//       setErr("Invalid NFT Address!");
//       return;
//     }

//     const tokenId = nftTokenIdRef.current?.value;
//     if (!tokenId || !numericRegex.test(tokenId)) {
//       setErr("Invalid token ID!");
//       return;
//     }

//     const startingPrice = startingPriceRef.current?.value;
//     if (!startingPrice || numericRegex.test(startingPrice)) {
//       setErr("Invalid starting price!");
//       return;
//     }

//     const endTime = endTimeRef.current?.value;
//     const endTimeDate = new Date(endTime);
//     if (!endTime || endTimeDate <= new Date()) {
//       setErr("End time must be in the future!");
//       return;
//     }

//     if (err) setErr("");

//     const auctionDetails = { nftAddress, tokenId, startingPrice, endTime: endTimeDate.getTime() };
//     console.log(auctionDetails);
//     // startAuction();
//   }

//   return (
//     <form className="space-y-2" onSubmit={handleAuctionCreation} onChange={() => err && setErr("")}>
//       <div className="space-y-1">
//         <Label htmlFor="nftAddress">NFT Address</Label>
//         <Input id="nftAddress" type="text" ref={nftAddressRef} placeholder="ex: 0x000....000" />
//       </div>
//       <div className="space-y-1">
//         <Label htmlFor="tokenId">Token ID</Label>
//         <Input id="tokenId" type="text" ref={nftTokenIdRef} placeholder="ex: 69" />
//       </div>
//       <div className="space-y-1">
//         <Label htmlFor="startingPrice">Starting Price</Label>
//         <div className="flex items-center gap-2">
//           <Input id="startingPrice" className="w-[150px]" type="text" ref={startingPriceRef} placeholder="ex: 1.0" />
//           <FaEthereum />
//         </div>
//       </div>
//       <div className="space-y-1">
//         <Label htmlFor="endTime">Auction End Time</Label>
//         <Input id="endTime" type="datetime-local" ref={endTimeRef} />
//       </div>

//       {err && (
//         <Alert variant="destructive">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{err}</AlertDescription>
//         </Alert>
//       )}

//       <Button type="submit">Start Auction</Button>
//     </form>
//   );
// }

// export default Create;
