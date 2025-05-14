"use client";

import ItemBasicInfoDisplay from "@/components/ItemBasicInfoDisplay";
import { fetchListing } from "@/fetchers/fetchListing";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

const ListingInfoDisplay = ({ queryKey }: { queryKey: string[] }) => {
  const { id } = useParams<{ id: string }>();
  const { data: listing } = useQuery({ queryKey, queryFn: () => fetchListing(id) });

  if (!listing) return;

  return <ItemBasicInfoDisplay data={listing} />;
};

// function BuyNFT({ nftAddress, tokenId, nftPrice }: { nftAddress: string; tokenId: string; nftPrice: string }) {
//   async function handleBuyItem() {
//     await buyItem(nftAddress, tokenId, nftPrice);
//   }
//   return (
//     <motion.div className=" space-y-2" initial="hidden" animate="visible" variants={glowUp}>
//       <p className="text-md text-muted-foreground">NFT Price</p>
//       <div className="p-4 bg-card rounded-lg w-fit flex flex-col gap-2 items-center">
//         <motion.div
//           className="flex items-center text-3xl text-secondary-foreground font-bold gap-2"
//           initial="hidden"
//           animate="visible"
//           variants={slideUp}
//         >
//           <p>{ethers.formatEther(nftPrice)}</p>
//           <FaEthereum />
//         </motion.div>
//         <ReusableDialogBox
//           title="Buy this NFT?"
//           DialogTriggerButton={<Button className="w-40 gap-2">Buy NFT</Button>}
//           Component={
//             <div>
//               <p>Are you sure you want to buy this NFT?</p>
//               <p>Once transaction started cannot be reverted.</p>
//               <p>
//                 <strong>Excess ETH will be refunded</strong>.
//               </p>
//             </div>
//           }
//           Buttons={<Button onClick={handleBuyItem}>Buy NFT</Button>}
//         />
//       </div>
//     </motion.div>
//   );
// }

// function AdminActions({ nftAddress, tokenId }: { nftAddress: string; tokenId: string }) {
//   const newPriceRef = useRef<HTMLInputElement>(null);
//   const [err, setErr] = useState<string>("");

//   async function handleDelist() {
//     await delistScript(nftAddress, tokenId);
//   }

//   async function handlePriceUpdate() {
//     const floatNumericRegex = /^\d+(\.\d+)?$/;
//     const newPrice = newPriceRef.current?.value;
//     if (!newPrice || newPrice === "0" || !floatNumericRegex.test(newPrice)) {
//       setErr("Provide a valid New Price!");
//       return;
//     }

//     await updatePriceScript(nftAddress, tokenId, newPrice);
//   }
//   return (
//     <div className="bg-card p-4 rounded-lg space-y-2 w-fit">
//       <div>
//         <ReusableDialogBox
//           title="Delist NFT?"
//           DialogTriggerButton={
//             <Button variant="destructive" className="w-full">
//               Delist NFT
//             </Button>
//           }
//           Component={<p>Are you sure you want to delist this NFT? Listing and all related data will be deleted!</p>}
//           Buttons={<Button onClick={handleDelist}>Delist</Button>}
//         />
//       </div>
//       <div>
//         <ReusableDialogBox
//           title="Delist NFT?"
//           DialogTriggerButton={<Button variant="secondary">Update Price</Button>}
//           Component={
//             <div className="space-y-2">
//               <p>Enter new price</p>
//               <div className="flex items-center gap-2">
//                 <Input
//                   type="text"
//                   placeholder="ex: 1.0"
//                   className="w-[150px]"
//                   ref={newPriceRef}
//                   onChange={() => err && setErr("")}
//                 />
//                 <FaEthereum />
//               </div>
//               {err && <p className="text-sm text-red-500">{err}</p>}
//             </div>
//           }
//           Buttons={<Button onClick={handlePriceUpdate}>Update</Button>}
//         />
//       </div>
//     </div>
//   );
// }

export default ListingInfoDisplay;
