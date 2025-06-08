import React from "react";
import { Skeleton } from "./ui/skeleton";

const InformationPageSkeleton = () => {
  return (
    <div className="lg:grid lg:gap-6 lg:grid-cols-3">
      <div className="flex items-center justify-center col-span-1">
        <Skeleton className="w-full h-72 lg:h-full mb-4" />
      </div>

      <div className="space-y-6 lg:col-span-2">
        <Skeleton className="w-full h-32" />
        <Skeleton className="w-full h-32" />
        <Skeleton className="w-full h-32" />
      </div>
    </div>
  );
};

export default InformationPageSkeleton;
