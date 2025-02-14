"use client";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import NFTCard from "./NFTCard";

const options = ["all", "listings", "auctions"];

const NFTCardGrid = ({ withOptions = false }: { withOptions?: boolean }) => {
  const { push } = useRouter();

  return (
    <div>
      <div className="flex gap-2 mb-4 overflow-auto items-center">
        {withOptions && (
          <>
            {options.map((opt) => (
              <p
                key={opt}
                onClick={() => {}}
                className="cursor-pointer text-sm text-secondary-foreground bg-card hover:bg-secondary px-4 py-2 rounded-lg font-semibold"
              >
                {opt.toUpperCase()}
              </p>
            ))}

            <Separator orientation="vertical" className="h-8 w-[1px] bg-gray-300 dark:bg-gray-600" />
          </>
        )}
      </div>

      {/* NFT Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <NFTCard key={index} />
        ))}
      </div>
    </div>
  );
};

export default NFTCardGrid;
