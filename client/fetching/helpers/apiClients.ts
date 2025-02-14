import axios from "axios";

export const graphApiClient = axios.create({
  baseURL: `https://api.studio.thegraph.com/query/${process.env.NEXT_PUBLIC_THE_GRAPH_API_KEY}`,
});

export const metadataApiClient = axios.create({
  baseURL: `https://eth-sepolia.g.alchemy.com/nft/v3/${process.env.NEXT_PUBLIC_ALCHEMY_API_KEY}`,
});
