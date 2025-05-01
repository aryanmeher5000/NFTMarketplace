import { QueryClient } from "@tanstack/react-query";
import { graphApiClient } from "./apiClients";

async function fetchGraphdata<T>(
  queryClient: QueryClient,
  query: string,
  endpoint: "listing" | "auction",
  id: string,
  type: "live" | "bought" | "sold",
  variables: Record<string, string | number>
) {
  const queryEndpoint =
    endpoint === "listing" ? "/marketplace_listing/version/latest" : "/marketplace_auction/version/latest";

  await queryClient.prefetchQuery({
    queryKey: ["graphData", endpoint, type, id],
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

export default fetchGraphdata;
