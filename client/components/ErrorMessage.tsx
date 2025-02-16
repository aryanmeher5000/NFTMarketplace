"use client";

import { useRouter } from "next/navigation";
import { Button } from "./ui/button";

const ErrorMessage = ({ errorMessage }: { errorMessage?: string }) => {
  const { push } = useRouter();
  return (
    <div className="flex items-center flex-col">
      <p className="p-4 text-lg text-center font-semibold text-red-400">
        {errorMessage || "Someting went wrong, please try again later!"}
      </p>
      <Button onClick={() => push("")} className="w-fit" variant="destructive">
        Try Again
      </Button>
    </div>
  );
};

export default ErrorMessage;
