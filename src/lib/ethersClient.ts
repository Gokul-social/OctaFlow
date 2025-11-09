import { ethers } from "ethers";

// Mock Octant v2 ABI - replace with actual ABI later
const OctantABI = [
  "event YieldGenerated(address indexed source, uint256 amount, uint256 timestamp)",
  "event AllocationCreated(uint256 indexed programId, string programName, uint256 amount, string category)",
  "function getTotalYield() external view returns (uint256)",
  "function getProgramAllocations(uint256 programId) external view returns (uint256)",
];

export interface YieldEvent {
  source: string;
  amount: bigint;
  timestamp: bigint;
}

export async function getYieldEvents(
  providerUrl: string,
  contractAddress: string
): Promise<YieldEvent[]> {
  try {
    const provider = new ethers.JsonRpcProvider(providerUrl);
    const contract = new ethers.Contract(contractAddress, OctantABI, provider);
    
    const filter = contract.filters.YieldGenerated();
    const events = await contract.queryFilter(filter, -1000); // Last 1000 blocks
    
    return events.map((event: any) => ({
      source: event.args.source,
      amount: event.args.amount,
      timestamp: event.args.timestamp,
    }));
  } catch (error) {
    console.error("Error fetching yield events:", error);
    return [];
  }
}

export async function getTotalYield(
  providerUrl: string,
  contractAddress: string
): Promise<bigint> {
  try {
    const provider = new ethers.JsonRpcProvider(providerUrl);
    const contract = new ethers.Contract(contractAddress, OctantABI, provider);
    return await contract.getTotalYield();
  } catch (error) {
    console.error("Error fetching total yield:", error);
    return BigInt(0);
  }
}

export function formatEther(value: bigint | string): string {
  return ethers.formatEther(value);
}

export function parseEther(value: string): bigint {
  return ethers.parseEther(value);
}

