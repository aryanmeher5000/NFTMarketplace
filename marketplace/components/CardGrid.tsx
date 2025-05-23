import DataNotAvailable from "./DataNotAvailable";
import GridPagination from "./Pagination";
import SearchFilters from "./SearchFilters";
import SomethingWentWrong from "./SomethingWentWrong";

interface InputProps<T> {
  displayData: T[] | null | undefined;
  error?: Error | null;
  refetch?: () => void;
  extraFiltersName?: string;
  totalActiveItems?: string;
  sortOptionsType?: "listing" | "auction";
  extraFilters?: { label: string; value: string }[];
  DisplayCard: React.FC<{ data: T }>;
}

const CardGrid = <T,>({
  DisplayCard,
  displayData,
  error,
  refetch,
  totalActiveItems,
  sortOptionsType = undefined,
  extraFilters = undefined,
  extraFiltersName = undefined,
}: InputProps<T>) => {
  if (error) return <SomethingWentWrong error={error} reset={refetch} />;

  return (
    <div>
      {sortOptionsType && (
        <SearchFilters
          sortOptionsType={sortOptionsType}
          extraFilters={extraFilters}
          extraFilterQueryName={extraFiltersName}
        />
      )}

      {!displayData || displayData.length === 0 ? (
        <DataNotAvailable />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayData?.map((data, index) => (
            <DisplayCard key={index} data={data} />
          ))}
        </div>
      )}

      {displayData && displayData.length > 0 && (
        <div className="flex justify-center mt-6">
          <GridPagination totalActiveItems={totalActiveItems} hasNextPage={displayData && displayData?.length >= 12} />
        </div>
      )}
    </div>
  );
};

export default CardGrid;
