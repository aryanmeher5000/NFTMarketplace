import Image from "next/image";
import dataNotFound from "@/public/notFound404.png";

const DataNotAvailable = () => {
  return (
    <div className="h-[calc(100vh-150px)] flex flex-col items-center justify-center text-center px-4">
      <Image src={dataNotFound} alt="Page not found" width={225} height={225} className="mb-6" />
      <h1 className="font-semibold text-2xl mb-2">Page not found!</h1>
      <p className="text-muted-foreground max-w-md">
        The resources youre looking for dont exist or might have been moved. Please check the URL or return to the homepage.
      </p>
    </div>
  );
};

export default DataNotAvailable;
