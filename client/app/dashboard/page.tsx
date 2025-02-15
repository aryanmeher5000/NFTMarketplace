"use client";
import { Separator } from "@/components/ui/separator";
import { useSearchParams, useRouter } from "next/navigation";
import React from "react";

const Pages = () => {
  return (
    <div>
      <Filters />
      <Separator orientation="horizontal" className="my-2" />
    </div>
  );
};

function Filters() {
  const options = ["listed", "sold", "auction", "auctioned", "bought"];
  const params = useSearchParams();
  const router = useRouter();
  const currentFilter = params.get("type");

  function handleChange(opt: string) {
    const url = new URLSearchParams(params.toString());
    url.set("type", opt);
    router.push(`?${url.toString()}`, { scroll: false });
  }

  return (
    <div className="flex gap-2 justify-center overflow-auto w-full">
      {options.map((opt) => (
        <p
          key={opt}
          className={`w-fit cursor-pointer text-sm font-semibold hover:bg-muted px-4 py-1 rounded-lg bg-card ${
            currentFilter === opt && "bg-muted"
          }`}
          onClick={() => handleChange(opt)}
        >
          {opt.toUpperCase()}
        </p>
      ))}
    </div>
  );
}

export default Pages;
