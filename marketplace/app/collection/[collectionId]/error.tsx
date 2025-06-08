"use client";

import SomethingWentWrong from "@/components/SomethingWentWrong";

const CollectionError = ({ error, reset }: { error: Error; reset: () => void }) => (
  <SomethingWentWrong error={error} reset={reset} />
);

export default CollectionError;
