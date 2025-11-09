import { createConfig, http } from "wagmi";
import { mainnet, polygon, arbitrum, sepolia } from "wagmi/chains";
import { injected, metaMask, coinbaseWallet, walletConnect } from "wagmi/connectors";

// Get project ID from WalletConnect Cloud (optional)
// You can get this from https://cloud.walletconnect.com
// Set NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID in your .env.local file
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

// Build connectors array - optimized for client-side detection
// The injected() connector will detect any wallet (MetaMask, Brave, etc.)
// metaMask() provides direct MetaMask integration
const connectors: any[] = [
  // Injected connector detects any wallet that injects window.ethereum
  // This will work with MetaMask, Brave Wallet, and other injected wallets
  injected(),
  // Direct MetaMask connector - provides better MetaMask-specific features
  metaMask(),
  // Coinbase Wallet connector
  coinbaseWallet({ 
    appName: "OctaFlow",
  }),
];

// Add WalletConnect only if project ID is provided and valid
if (projectId && projectId.length > 0 && projectId !== "demo-project-id") {
  connectors.push(
    walletConnect({ 
      projectId,
      showQrModal: true,
    })
  );
}

// Create Wagmi config with multiple chains and connectors
export const wagmiConfig = createConfig({
  chains: [mainnet, polygon, arbitrum, sepolia],
  connectors,
  transports: {
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [arbitrum.id]: http(),
    [sepolia.id]: http(),
  },
  ssr: true, // Enable SSR support
});

