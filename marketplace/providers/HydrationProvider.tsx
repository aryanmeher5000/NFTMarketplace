import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { PropsWithChildren } from "react";

const HydrationProvider = ({ queryClient, children }: PropsWithChildren<{ queryClient: QueryClient }>) => {
  const dehydratedState = dehydrate(queryClient);
  return <HydrationBoundary state={dehydratedState}>{children}</HydrationBoundary>;
};

export default HydrationProvider;
