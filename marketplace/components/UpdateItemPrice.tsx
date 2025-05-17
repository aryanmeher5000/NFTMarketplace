"use client";

import { ListingData } from "@/fetchers/helpers/interfaces";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { formatEther } from "viem";

const UpdateItemPrice = ({ listing }: { listing: ListingData }) => {
  return (
    <ConfirmationPopupTemplate
      title="Update Item Price"
      buttonText="Update Item Price"
      buttonStyle="updateButton"
      data={listing}
      MainComponent={
        <div>
          <p className="text-sm mb-2 ml-2">
            <span className="text-muted-foreground">Current Price: </span>
            <span className="font-bold">{formatEther(BigInt(listing.price))} ETH</span>
          </p>

          <Input placeholder="Enter New Price" type="number" />

          <Separator className="my-4" />

          <Button className="w-full baseButton updateButton">Update Item Price</Button>
        </div>
      }
    />
  );
  //   <Dialog>
  //     <DialogTrigger asChild>
  //       <div className="px-2 pb-2">
  //         <Button className="baseButton updateButton">Update Price</Button>
  //       </div>
  //     </DialogTrigger>

  //     <DialogContent onInteractOutside={(e) => e.preventDefault()}>
  //       <DialogHeader>
  //         <DialogTitle className="text-center mb-4">Update Item Price</DialogTitle>
  //         <Separator />
  //       </DialogHeader>

  //       <div className="flex flex-col items-center space-y-4 w-full">
  //         <div className="flex flex-row justify-start gap-4 w-full ">
  //           <div>
  //             <Image
  //               src={imge}
  //               width={0}
  //               height={0}
  //               alt="imge"
  //               style={{ width: "140px", height: "140px", borderRadius: "10px" }}
  //             />
  //           </div>

  //           <div className="flex flex-1 flex-col justify-center gap-2">
  //             <p className="text-2xl font-bold">NFT Name</p>

  //             <Separator />

  //             <div>
  //               <p className="text-sm w-full">Contract Name (0xijijfojohwoifh)</p>
  //             </div>

  //             <Separator />

  //             <p className="text-sm">
  //               Token ID: <span className="font-bold">6969</span>
  //             </p>

  //             <Separator />

  //             <p className="text-sm font-bold">Current Price: 69.384 ETH</p>
  //           </div>
  //         </div>

  //         <Separator />

  // <div className="w-full">

  //           <Separator className="my-4" />

  //           <p className="text-center text-sm mt-2 text-muted-foreground">
  //             (The transaction may take some time to process. Please wait patiently and check the Activity tab for real-time
  //             updates and more details. )
  //           </p>

  //           <Separator className="my-4" />

  //           <div className="mt-2 text-xs text-muted-foreground space-y-1">
  //             <p>Are you sure you want to proceed?</p>
  //             <ul className="list-disc list-inside">
  //               <li>This action cannot be undone.</li>
  //               <li>A transaction fee in ETH will be required.</li>
  //               <li>Your wallet will be permanently affected.</li>
  //               <li>Ensure you have reviewed all details carefully.</li>
  //             </ul>
  //           </div>
  //         </div>
  //       </div>
  //     </DialogContent>
  //   </Dialog>
  // );
};

export default UpdateItemPrice;
