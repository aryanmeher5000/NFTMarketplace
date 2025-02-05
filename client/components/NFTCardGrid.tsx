"use client";
import React from "react";
import NFTCard from "./NFTCard";
import { Separator } from "@/components/ui/separator";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const options = ["all", "listings", "auctions"];
const categories = ["all", "art", "gaming", "photography", "music"];

const NFTCardGrid = ({ withOptions = false }: { withOptions?: boolean }) => {
  const { push } = useRouter();
  const query = useSearchParams();
  const pathName = usePathname();

  function handleQueryChange({ option, category }: { option?: string; category?: string }) {
    const newQuery = new URLSearchParams(query.toString());

    if (option) {
      if (option === "all") newQuery.delete("option");
      else newQuery.set("option", option);
    } else if (category) {
      if (category === "all") newQuery.delete("category");
      else newQuery.set("category", category);
    }

    newQuery.delete("page");
    push(`${pathName}?${newQuery.toString()}`);
  }

  return (
    <div>
      <div className="flex gap-2 mb-4 overflow-auto items-center">
        {withOptions && (
          <>
            {options.map((opt) => (
              <p
                key={opt}
                onClick={() => handleQueryChange({ option: opt })}
                className="cursor-pointer text-sm text-secondary-foreground bg-card hover:bg-secondary px-4 py-2 rounded-lg font-semibold"
              >
                {opt.toUpperCase()}
              </p>
            ))}

            <Separator orientation="vertical" className="h-8 w-[1px] bg-gray-300 dark:bg-gray-600" />
          </>
        )}

        {categories.map((cat) => (
          <p
            key={cat}
            onClick={() => handleQueryChange({ category: cat })}
            className="cursor-pointer text-sm text-secondary-foreground bg-card hover:bg-secondary px-4 py-2 rounded-lg font-semibold"
          >
            {cat.toUpperCase()}
          </p>
        ))}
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
