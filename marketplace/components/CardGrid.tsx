import DataNotAvailable from "./DataNotAvailable";
import GridPagination from "./Pagination";

interface InputProps<T> {
  displayData: T[] | null;
  totalActiveItems?: string;
  DisplayCard: React.FC<{ data: T }>;
}

const CardGrid = <T,>({ DisplayCard, displayData, totalActiveItems }: InputProps<T>) => {
  if (!displayData || displayData.length === 0) return <DataNotAvailable />;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {displayData?.map((data, index) => (
          <DisplayCard key={index} data={data} />
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <GridPagination totalActiveItems={totalActiveItems} hasNextPage={displayData && displayData.length >= 12} />
      </div>
    </div>
  );
};

export default CardGrid;
