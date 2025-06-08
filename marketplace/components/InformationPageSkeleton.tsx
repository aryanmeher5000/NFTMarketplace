import React from "react";
import { Skeleton } from "./ui/skeleton";
import { Separator } from "./ui/separator";

const InformationPageSkeleton = () => {
  return (
    <div className="lg:grid lg:gap-6 lg:grid-cols-3 h-full">
      <div className="min-h-[250px] flex items-center justify-center lg:h-full">
        <Skeleton className="w-full h-[250px] mb-6 lg:h-[75%]" />
      </div>

      <div className="space-y-4 lg:col-span-2">
        <div>
          <Skeleton className="lg:w-[60%] h-10 mb-2" />
          <Skeleton className="w-[50%] h-4 mb-2" />
          <Skeleton className="w-[50%] h-4" />
        </div>

        <Separator />

        <div>
          <Skeleton className="w-[30%] h-4 mb-4" />
          <Skeleton className="lg:w-[80%] h-32" />
        </div>

        <Separator />

        <div>
          <Skeleton className="w-[30%] h-4 mb-4" />
          <Skeleton className="lg:w-[50%] h-10 mb-4" />
          <Skeleton className="lg:w-[80%] h-28" />
        </div>

        <Separator />

        <Skeleton className="h-10 mb-4" />
      </div>
    </div>
  );
};

export default InformationPageSkeleton;
