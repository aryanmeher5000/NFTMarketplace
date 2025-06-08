"use client";

import SomethingWentWrong from "@/components/SomethingWentWrong";

const AuctionedPageLoading = ({ error, reset }: { error: Error; reset: () => void }) => (
  <SomethingWentWrong error={error} reset={reset} />
);

export default AuctionedPageLoading;
