import { graphApiClient } from "./apiClients";

async function fetchData<T>(endpoint: string, query: string, variables: Record<string, string | number>) {
  try {
    const res = await graphApiClient.post<{ data: T }>(
      endpoint,
      { query, variables },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    console.log(res.data);
    return res.data.data;
  } catch (err) {
    console.error("Error fetching data from GraphQL Endpoint:", err);
    return null;
  }
}

export default fetchData;
