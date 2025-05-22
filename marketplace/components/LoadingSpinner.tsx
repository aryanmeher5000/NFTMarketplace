import { Loader2 } from "lucide-react";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center w-full h-[20vh] bg-card p-4 rounded-md mb-4">
      <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
    </div>
  );
};

export default LoadingSpinner;
