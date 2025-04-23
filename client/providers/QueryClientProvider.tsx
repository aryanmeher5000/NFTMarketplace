"use client";

import { PropsWithChildren } from "react";
import { QueryClientProvider as ReactQueryClientProvider } from "@tanstack/react-query";
import getQueryClient from "@/lib/getQueryClient";

function QueryClientProvider({ children }: PropsWithChildren) {
  const queryClient = getQueryClient();

  return <ReactQueryClientProvider client={queryClient}>{children}</ReactQueryClientProvider>;
}

export default QueryClientProvider;
