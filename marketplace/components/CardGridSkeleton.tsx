import { Separator } from "./ui/separator";
import { Skeleton } from "./ui/skeleton";

const CardGridSkeleton = ({
  includeUpperBox = false,
  includeFilters = false,
}: {
  includeUpperBox?: boolean;
  includeFilters?: boolean;
}) => {
  const numOfCards = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <div>
      {includeUpperBox && (
        <div className="w-full flex justify-center">
          <Skeleton className="w-full lg:w-[40%] h-40 mb-4" />
        </div>
      )}

      {includeFilters && (
        <div className="mb-4 flex gap-3 overflow-y-auto">
          <Skeleton className="w-8 h-8" />

          {numOfCards.map((filt) => (
            <div key={filt}>
              <Skeleton className="h-8 w-24" />
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {numOfCards.map((data) => (
          <div key={data} className="rounded-xl bg-card">
            <Skeleton className="w-full h-60 rounded-lg" />
            <div className="p-2 space-y-2">
              <Skeleton className="w-[150px] h-6" />

              <Separator />

              <Skeleton className="w-[150px] h-6" />

              <Skeleton className="w-full h-8" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <Skeleton className="w-48 h-10" />
      </div>
    </div>
  );
};

export default CardGridSkeleton;
