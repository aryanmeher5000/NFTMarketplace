import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangeEvent, Dispatch, SetStateAction } from "react";

export const checkValidTokenId = (tokenId?: string) => {
  if (!tokenId) return false;
  const n = Number(tokenId);
  return Number.isInteger(n) && n >= 0;
};

const TokenIdInput = ({ setTokenId }: { setTokenId: Dispatch<SetStateAction<string>> }) => {
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => setTokenId(event.currentTarget.value);

  return (
    <div className="space-y-1">
      <Label htmlFor="tokenId">Token ID</Label>
      <Input id="tokenId" type="number" step={1} placeholder="ex: 69" onChange={handleInputChange} required />
    </div>
  );
};

export default TokenIdInput;
