import GridPagination from "./Pagination";

interface InputProps<T> {
  displayData: T[] | null;
  DisplayCard: React.FC<T>;
}

const CardGrid = <T,>({ DisplayCard, displayData }: InputProps<T>) => {
  if (!displayData || displayData.length === 0)
    return (
      <div className="p-4 text-center text-muted-foreground">
        <p>No items available currently, please check back later!</p>
      </div>
    );

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {displayData?.map((data, index) => (
          <DisplayCard key={index} {...data} />
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <GridPagination />
      </div>
    </div>
  );
};

export default CardGrid;
