import { Skeleton } from "./ui/skeleton";

const CardGridSkeleton = () => {
  const numOfCards = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {numOfCards.map((data) => (
          <div key={data} className="rounded-xl bg-card">
            <Skeleton className="w-full h-[330px] rounded-lg" />
            <div className="p-4 space-y-2">
              <Skeleton className="w-[150px] h-[30px]" />
              <Skeleton className="w-[100px] h-[20px]" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <Skeleton className="w-[200px] h-[40px]" />
      </div>
    </div>
  );
};

export default CardGridSkeleton;
