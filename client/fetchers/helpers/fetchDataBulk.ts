import { graphApiClient, metadataApiClient } from "./apiClients";
import { BasicNFTData, NFTMetadata, Token } from "./interfaces";

interface GraphDataBulk<T extends BasicNFTData> {
  [key: string]: T[];
}

type ReturnData<T> = T & { metaData?: NFTMetadata["raw"] };

async function fetchDataBulk<G extends BasicNFTData>(
  endpoint: "listing" | "auction",
  query: string,
  keyName: string,
  variables: Record<string, string | number>
) {
  const queryEndpoint = `/marketplace_${endpoint}/version/latest`;

  try {
    //fetch basic nft data
    const graphData = await graphApiClient.post<{ data: GraphDataBulk<G> }>(
      queryEndpoint,
      { query, variables },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    //check data integrity
    if (!graphData?.data.data) {
      console.log(graphData);
      throw Error("Error fetching basic data bulk!");
    }

    //map data for easy access and prepare queryData
    const queryData: Token[] = [];
    graphData.data.data[keyName].forEach((val) => {
      queryData.push({ contractAddress: val.nftAddress, tokenId: val.tokenId, tokenType: "ERC721" });
    });

    //fetch metadata for nfts
    const metaData = await metadataApiClient.post<{ nfts: NFTMetadata[] }>(
      "/getNFTMetadataBatch",
      { tokens: queryData },
      {
        headers: { "Content-Type": "application/json", Accept: "application/json" },
      }
    );
    //index metadata for faster retrival
    const metaMap = new Map<string, NFTMetadata["raw"]>();
    metaData.data.nfts.forEach((val) => metaMap.set(`${val.raw.contract.address}-${val.raw.tokenId}`, val.raw));

    //check data integrity
    if (!metaData.data) {
      console.log(metaData);
      throw Error("Error fetching metadata bulk!");
    }

    //combine basic nft data and nft metadata together
    const data: ReturnData<G>[] = [];
    graphData.data.data[keyName].forEach((val) => {
      const tempMetaData = metaMap.get(`${val.nftAddress}-${val.tokenId}`);
      data.push({ ...val, metaData: tempMetaData });
    });

    return data;
  } catch (err) {
    console.log(err);
    throw Error("Something went wrong while fetching data in bulk!");
  }
}

export default fetchDataBulk;
