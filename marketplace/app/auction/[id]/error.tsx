"use client";

import SomethingWentWrong from "@/components/SomethingWentWrong";

const AuctionPageError = ({ error, reset }: { error: Error; reset: () => void }) => (
  <SomethingWentWrong error={error} reset={reset} />
);

export default AuctionPageError;
