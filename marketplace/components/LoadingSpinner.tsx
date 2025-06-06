import { Loader2 } from "lucide-react";

const LoadingSpinner = ({ loadingText }: { loadingText?: string }) => {
  return (
    <div className="flex flex-col justify-center items-center w-full h-[20vh] bg-card p-4 rounded-md mb-4">
      <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />

      {loadingText && <p className="text-muted-foreground text-sm mt-1">{loadingText}</p>}
    </div>
  );
};

export default LoadingSpinner;
