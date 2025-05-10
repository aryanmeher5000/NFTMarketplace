import { graphApiClient, metadataApiClient } from "./apiClients";
import { BasicNFTData, NFTMetadata } from "./interfaces";

interface GraphData<T extends BasicNFTData> {
  [key: string]: T;
}

type ReturnData<T> = T & { metaData?: NFTMetadata["raw"] };

async function fetchData<G extends BasicNFTData>(
  endpoint: "listing" | "auction",
  query: string,
  keyName: string,
  variables: Record<string, string | number>
) {
  const queryEndpoint = `/marketplace_${endpoint}/version/latest`;
  try {
    //fetch basic nft data
    const graphData = await graphApiClient.post<{ data: GraphData<G> }>(
      queryEndpoint,
      { query, variables },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    //check data integrity
    if (!graphData?.data?.data) {
      console.log("Error fetching basic data!");
      console.log(graphData);
      return;
    }

    //fetch metadata about the nft
    const { nftAddress, tokenId } = graphData.data.data[keyName];
    const metaData = await metadataApiClient.get<NFTMetadata>("/getNFTMetadata", {
      params: { nftAddress, tokenId },
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });

    //check data integrity
    if (!metaData.data) {
      console.log("Error fetching metadata!");
      console.log(metaData);
      throw Error("Error fetching Metadata from Alchemy!");
    }

    //return data in more convinient form
    const data: ReturnData<G> = { ...graphData.data.data[keyName], metaData: metaData.data.raw };
    return data;
  } catch (err) {
    console.log(err);
    throw Error("Something went wrong while fetching data!");
  }
}

export default fetchData;
