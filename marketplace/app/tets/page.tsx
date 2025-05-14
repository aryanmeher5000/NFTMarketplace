"use client";

import { Button } from "@/components/ui/button";
import useDelistItem from "@/hooks/useDelistItem";

const Tets = () => {
  const { delistItem, hash, error, isPending, isSuccess } = useDelistItem("0x5FbDB2315678afecb367f032d93F642f64180aa3", "1");

  console.log(hash);

  return (
    <div>
      <Button
        onClick={() => {
          console.log("Listing");
          delistItem();
          console.log("Listed");
        }}
      >
        Thing
      </Button>
    </div>
  );
};

export default Tets;
