"use client";

import SomethingWentWrong from "@/components/SomethingWentWrong";

const error = ({ error, reset }: { error: Error; reset: () => void }) => {
  return <SomethingWentWrong error={error} reset={reset} />;
};

export default error;
