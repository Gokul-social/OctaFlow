import { request, gql } from "graphql-request";

const endpoint = process.env.NEXT_PUBLIC_GRAPH_ENDPOINT || "https://api.thegraph.com/subgraphs/name/octaflow/demo";

export interface YieldData {
  id: string;
  source: string;
  amount: string;
  timestamp: string;
}

export interface AllocationData {
  id: string;
  programId: string;
  programName: string;
  amount: string;
  category: string;
  timestamp: string;
}

export async function fetchYieldData(): Promise<{ yields: YieldData[] }> {
  try {
    const query = gql`
      {
        yields(first: 10, orderBy: timestamp, orderDirection: desc) {
          id
          source
          amount
          timestamp
        }
      }
    `;
    return await request(endpoint, query);
  } catch (error) {
    console.error("Error fetching yield data:", error);
    // Return mock data if Graph endpoint fails
    return {
      yields: [
        {
          id: "1",
          source: "Uniswap V3",
          amount: "125000",
          timestamp: (Date.now() - 86400000).toString(),
        },
        {
          id: "2",
          source: "Aave",
          amount: "98000",
          timestamp: (Date.now() - 172800000).toString(),
        },
        {
          id: "3",
          source: "Compound",
          amount: "156000",
          timestamp: (Date.now() - 259200000).toString(),
        },
      ],
    };
  }
}

export async function fetchAllocationsData(): Promise<{ allocations: AllocationData[] }> {
  try {
    const query = gql`
      {
        allocations(first: 10, orderBy: timestamp, orderDirection: desc) {
          id
          programId
          programName
          amount
          category
          timestamp
        }
      }
    `;
    return await request(endpoint, query);
  } catch (error) {
    console.error("Error fetching allocations data:", error);
    // Return mock data if Graph endpoint fails
    return {
      allocations: [
        {
          id: "1",
          programId: "prog-001",
          programName: "Ecosystem Grants",
          amount: "50000",
          category: "Grants",
          timestamp: (Date.now() - 86400000).toString(),
        },
        {
          id: "2",
          programId: "prog-002",
          programName: "Developer Bounties",
          amount: "35000",
          category: "Bounties",
          timestamp: (Date.now() - 172800000).toString(),
        },
        {
          id: "3",
          programId: "prog-003",
          programName: "Community Initiatives",
          amount: "28000",
          category: "Community",
          timestamp: (Date.now() - 259200000).toString(),
        },
      ],
    };
  }
}

