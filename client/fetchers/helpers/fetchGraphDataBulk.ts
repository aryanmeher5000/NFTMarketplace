import { QueryClient } from "@tanstack/react-query";
import { graphApiClient } from "./apiClients";

async function fetchGraphDataBulk<T>(
  queryClient: QueryClient,
  endpoint: "listing" | "auction",
  query: string,
  page: number,
  type: "live" | "bought" | "sold" | "failed",
  variables: Record<string, string | number>
) {
  const queryEndpoint =
    endpoint === "listing" ? "/marketplace_listing/version/latest" : "/marketplace_auction/version/latest";

  await queryClient.prefetchQuery({
    queryKey: ["graphDataBulk", endpoint, type, page],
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
  });
}

export default fetchGraphDataBulk;
