import Image from "next/image";
import dataNotAvailable from "@/public/noResults.png";

const DataNotAvailable = () => {
  return (
    <div className="h-[calc(100vh-150px)] flex flex-col items-center justify-center text-center px-4">
      <Image src={dataNotAvailable} alt="No results found" width={225} height={225} className="mb-6" />
      <h1 className="font-semibold text-2xl mb-2">No results found!</h1>
      <p className="text-muted-foreground max-w-md">
        We couldn’t find anything matching your search. Try using different keywords or check back later.
      </p>
    </div>
  );
};

export default DataNotAvailable;
