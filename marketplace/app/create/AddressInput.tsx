"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangeEvent, Dispatch, SetStateAction } from "react";
import { isAddress } from "viem";

export const checkValidAddress = (address?: string) => !!address && isAddress(address);

const AddressInput = ({ setAddress }: { setAddress: Dispatch<SetStateAction<string>> }) => {
  const handleAddressChange = (event: ChangeEvent<HTMLInputElement>) => setAddress(event.currentTarget.value);

  return (
    <div className="space-y-1">
      <Label htmlFor="nftAddress">NFT Address</Label>
      <Input id="nftAddress" type="text" placeholder="ex: 0xabc...xyz" onChange={handleAddressChange} required />
    </div>
  );
};

export default AddressInput;
