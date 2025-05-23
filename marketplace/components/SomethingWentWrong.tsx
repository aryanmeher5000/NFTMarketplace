"use client";

import Image from "next/image";
import smthinWentWrong from "@/public/somethingWentWrong.png";
import { Button } from "./ui/button";

const SomethingWentWrong = ({ error, reset }: { error: Error; reset?: () => void }) => {
  return (
    <div className="h-[calc(100vh-150px)] w-full flex flex-col items-center justify-center text-center px-4">
      <Image src={smthinWentWrong} alt="Something went wrong" width={250} height={250} className="mb-6" />

      <h1 className="text-2xl font-semibold mb-2">Oops! Something went wrong</h1>

      <p className="text-muted-foreground max-w-md mb-6">
        {error?.message
          ? error.message
          : "An unexpected error occurred. Please try again. If the problem persists, contact support."}
      </p>

      {reset && (
        <Button onClick={() => reset()} className="baseButton sellButton">
          Try Again
        </Button>
      )}
    </div>
  );
};

export default SomethingWentWrong;
