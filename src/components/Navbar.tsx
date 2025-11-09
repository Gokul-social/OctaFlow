"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, ChevronDown, Copy, ExternalLink } from "lucide-react";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors, isPending, error: connectError } = useConnect();
  const { disconnect } = useDisconnect();
  const [showWalletMenu, setShowWalletMenu] = useState(false);
  const [showConnectMenu, setShowConnectMenu] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Handle client-side mounting for wallet detection
  useEffect(() => {
    setMounted(true);
    
    // Check if MetaMask is available
    if (typeof window !== 'undefined' && window.ethereum) {
      console.log('Wallet detected:', {
        ethereum: !!window.ethereum,
        isMetaMask: window.ethereum.isMetaMask,
        providers: window.ethereum.providers,
      });
    }
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowWalletMenu(false);
        setShowConnectMenu(false);
      }
    };

    if (showWalletMenu || showConnectMenu) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showWalletMenu, showConnectMenu]);

  const handleConnect = (connector?: typeof connectors[0]) => {
    if (isConnected) {
      disconnect();
      setShowWalletMenu(false);
    } else {
      if (connector) {
        // If connector is provided, use it
        if (connector.ready) {
          connect({ connector });
          setShowConnectMenu(false);
        } else {
          console.warn('Connector not ready:', connector.name, connector.id);
          // Try to connect anyway - sometimes ready state is not accurate
          try {
            connect({ connector });
            setShowConnectMenu(false);
          } catch (error) {
            console.error('Connection error:', error);
          }
        }
      } else {
        // Auto-select best available connector
        const bestConnector = 
          connectors.find((c) => c.ready && (c.id === "metaMask" || c.id === "io.metamask")) ||
          connectors.find((c) => c.ready && c.id === "injected") ||
          connectors.find((c) => c.id === "metaMask") ||
          connectors.find((c) => c.id === "injected") ||
          connectors[0];
        
        if (bestConnector) {
          console.log('Attempting to connect with:', bestConnector.name, bestConnector.id);
          connect({ connector: bestConnector });
          setShowConnectMenu(false);
        }
      }
    }
  };

  const formatAddress = (addr: string | undefined) => {
    if (!addr) return "";
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
      setShowWalletMenu(false);
      // You could add a toast notification here
    }
  };

  const getExplorerUrl = () => {
    if (!address || !chain) return "";
    const explorer = chain.blockExplorers?.default?.url;
    return explorer ? `${explorer}/address/${address}` : "";
  };

  const navItems = [
    { path: "/yield", label: "Yield" },
    { path: "/allocations", label: "Allocations" },
    { path: "/impact", label: "Impact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-[#00FF94]">OctaFlow</span>
          </Link>

          <div className="flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className="relative px-3 py-2 text-sm font-medium transition-colors"
                >
                  <span
                    className={`${
                      isActive ? "text-[#00FF94]" : "text-gray-400"
                    } hover:text-[#00FF94] transition-colors`}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00FF94]"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="relative" ref={menuRef}>
            {isConnected ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setShowWalletMenu(!showWalletMenu);
                    setShowConnectMenu(false);
                  }}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors border border-gray-700"
                >
                  <Wallet size={18} />
                  <span>{formatAddress(address)}</span>
                  <ChevronDown size={16} className={`transition-transform ${showWalletMenu ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {showWalletMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-12 mt-2 w-56 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50 overflow-hidden"
                    >
                      <div className="p-2">
                        <div className="px-3 py-2 text-sm text-gray-400 border-b border-gray-700 mb-1">
                          {chain?.name || "Connected"}
                        </div>
                        <button
                          onClick={copyAddress}
                          className="w-full flex items-center space-x-2 px-3 py-2 text-left text-white hover:bg-gray-700 rounded transition-colors"
                        >
                          <Copy size={16} />
                          <span>Copy Address</span>
                        </button>
                        {getExplorerUrl() && (
                          <a
                            href={getExplorerUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center space-x-2 px-3 py-2 text-left text-white hover:bg-gray-700 rounded transition-colors"
                          >
                            <ExternalLink size={16} />
                            <span>View on Explorer</span>
                          </a>
                        )}
                        <div className="border-t border-gray-700 mt-1 pt-1">
                          <button
                            onClick={() => handleConnect()}
                            className="w-full flex items-center justify-center px-3 py-2 text-red-400 hover:bg-gray-700 rounded transition-colors"
                          >
                            Disconnect
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => {
                    // If only one connector and it's ready, connect directly
                    if (connectors.length === 1 && connectors[0].ready) {
                      handleConnect(connectors[0]);
                    } else {
                      // Otherwise, show the menu
                      setShowConnectMenu(!showConnectMenu);
                    }
                  }}
                  disabled={isPending}
                  className="flex items-center space-x-2 px-4 py-2 bg-[#00FF94] text-black rounded-lg font-medium hover:bg-[#00e685] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Wallet size={18} />
                  <span>{isPending ? "Connecting..." : "Connect Wallet"}</span>
                  <ChevronDown size={16} className={`transition-transform ${showConnectMenu ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {showConnectMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-12 mt-2 w-72 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50 overflow-hidden"
                    >
                      <div className="p-2">
                        <div className="px-3 py-2 text-sm text-gray-400 border-b border-gray-700 mb-1">
                          Select Wallet
                        </div>
                        {!mounted ? (
                          <div className="px-3 py-2 text-sm text-gray-400">
                            Loading wallets...
                          </div>
                        ) : connectors.length > 0 ? (
                          connectors.map((connector) => {
                            // Check if wallet is actually available (even if connector.ready is false)
                            // This is important because sometimes MetaMask is installed but 
                            // the connector hasn't detected it yet due to timing issues
                            const isWalletAvailable = typeof window !== 'undefined' && window.ethereum && (
                              connector.id === 'metaMask' || connector.id === 'io.metamask' || connector.id?.includes('metaMask')
                                ? (window.ethereum.isMetaMask || (window.ethereum as any).providers?.some((p: any) => p.isMetaMask))
                                : connector.id === 'injected' || connector.id === 'injected'
                                ? !!window.ethereum
                                : connector.id === 'coinbaseWalletSDK' || connector.id?.includes('coinbase')
                                ? !!(window.ethereum as any).isCoinbaseWallet
                                : true
                            );
                            
                            // Allow connection if connector is ready OR if wallet is actually available
                            const canConnect = connector.ready || isWalletAvailable;
                            
                            return (
                              <div key={connector.id}>
                                <button
                                  onClick={() => {
                                    // Always try to connect - handleConnect will handle errors
                                    handleConnect(connector);
                                  }}
                                  disabled={isPending}
                                  className={`w-full flex items-center justify-between px-3 py-2 text-left text-white rounded transition-colors ${
                                    canConnect 
                                      ? 'hover:bg-gray-700' 
                                      : 'opacity-60 hover:opacity-80'
                                  } ${isPending ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                >
                                  <span>{connector.name}</span>
                                  {!canConnect && (
                                    <span className="ml-2 text-xs text-gray-500">(Not installed)</span>
                                  )}
                                  {canConnect && !connector.ready && (
                                    <span className="ml-2 text-xs text-[#00FF94]">(Click to try)</span>
                                  )}
                                </button>
                              {!connector.ready && connector.id === "metaMask" && (
                                <a
                                  href="https://metamask.io/download/"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block px-3 pb-2 text-xs text-[#00FF94] hover:text-[#00e685] transition-colors"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  Install MetaMask →
                                </a>
                              )}
                              {!connector.ready && connector.id === "coinbaseWalletSDK" && (
                                <a
                                  href="https://www.coinbase.com/wallet"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block px-3 pb-2 text-xs text-[#00FF94] hover:text-[#00e685] transition-colors"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  Install Coinbase Wallet →
                                </a>
                              )}
                            </div>
                            );
                          })
                        ) : (
                          <div className="px-3 py-2 text-sm text-gray-400">
                            No wallets available
                          </div>
                        )}
                        {connectError && (
                          <div className="px-3 py-2 mt-2 pt-2 border-t border-red-700/50">
                            <p className="text-xs text-red-400 mb-1">
                              Connection Error:
                            </p>
                            <p className="text-xs text-red-300">
                              {connectError.message}
                            </p>
                          </div>
                        )}
                        {connectors.length > 0 && connectors.every((c) => !c.ready) && (
                          <div className="px-3 py-2 mt-2 pt-2 border-t border-gray-700">
                            <p className="text-xs text-gray-400 mb-2">
                              No wallet detected. Install a wallet extension to continue:
                            </p>
                            <div className="space-y-1">
                              <a
                                href="https://metamask.io/download/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-xs text-[#00FF94] hover:text-[#00e685] transition-colors"
                              >
                                • MetaMask (Recommended)
                              </a>
                              <a
                                href="https://www.coinbase.com/wallet"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-xs text-[#00FF94] hover:text-[#00e685] transition-colors"
                              >
                                • Coinbase Wallet
                              </a>
                              <a
                                href="https://brave.com/wallet/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-xs text-[#00FF94] hover:text-[#00e685] transition-colors"
                              >
                                • Brave Wallet
                              </a>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                              After installing, refresh this page.
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

