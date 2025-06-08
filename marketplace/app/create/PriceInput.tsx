import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangeEvent, Dispatch, SetStateAction } from "react";
import { FaEthereum } from "react-icons/fa6";

export const checkValidPrice = (price?: string) => {
  if (!price) return false;
  const priceValue = parseFloat(price);
  if (isNaN(priceValue) || priceValue <= 0) return false;

  return true;
};

const PriceInput = ({ setPrice }: { setPrice: Dispatch<SetStateAction<string>> }) => {
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => setPrice(event.currentTarget.value);

  return (
    <div className="space-y-1">
      <Label htmlFor="price">Price</Label>
      <div className="flex items-center gap-2">
        <Input
          id="price"
          type="number"
          min="0"
          step="any"
          placeholder="ex: 2.69"
          onChange={handleInputChange}
          className="w-[150px]"
          required
        />
        <FaEthereum />
      </div>
    </div>
  );
};

export default PriceInput;
