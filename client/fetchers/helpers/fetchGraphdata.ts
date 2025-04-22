import { QueryClient } from "@tanstack/react-query";
import { graphApiClient } from "./apiClients";

async function fetchGraphdata<T>(
  id: string,
  queryClient: QueryClient,
  endpoint: "listing" | "auction",
  query: string,
  variables: Record<string, string | number>
) {
  const queryEndpoint =
    endpoint === "listing" ? "/marketplace_listing/version/latest" : "/marketplace_auction/version/latest";

  await queryClient.prefetchQuery({
    queryKey: ["graphData", endpoint, id],
    queryFn: async () => {
      const res = await graphApiClient.post<{ data: T }>(
        queryEndpoint,
        { query, variables },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!res || !res?.data || !res?.data.data) {
        console.log(res);
        throw Error("Error fetching data from The Graph!");
      }

      return res.data.data;
    },
    retry: 2, // Retry 2 times other than initial fetch
    retryDelay: 1000 * 10, // 10 Seconds
    staleTime: 1000 * 60 * 5, // 5 Mins
  });
}

export default fetchGraphdata;
