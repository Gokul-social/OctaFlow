"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import YieldChart from "@/components/YieldChart";
import Loader from "@/components/Loader";

interface YieldData {
  id: string;
  source: string;
  amount: string;
  timestamp: string;
}

export default function YieldPage() {
  const [yieldData, setYieldData] = useState<YieldData[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalYield, setTotalYield] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
        const response = await fetch(`${apiUrl}/api/yield`);
        const result = await response.json();
        if (result.success) {
          setYieldData(result.data.yields || []);
          const total = result.data.yields?.reduce(
            (sum: number, item: YieldData) => sum + parseFloat(item.amount),
            0
          ) || 0;
          setTotalYield(total);
        }
      } catch (error) {
        console.error("Error fetching yield data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  const chartData = yieldData.map((item) => ({
    date: item.timestamp,
    amount: parseFloat(item.amount),
    source: item.source,
  }));

  // Calculate growth percentage (mock calculation)
  const growth = yieldData.length > 1
    ? ((parseFloat(yieldData[0].amount) - parseFloat(yieldData[yieldData.length - 1].amount)) /
        parseFloat(yieldData[yieldData.length - 1].amount)) *
      100
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-2">Yield Overview</h1>
        <p className="text-gray-400">
          Track yield generation from DeFi protocols and revenue sources
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <p className="text-gray-400 text-sm mb-2">Total Yield</p>
          <p className="text-3xl font-bold text-[#00FF94]">
            ${totalYield.toLocaleString()}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <p className="text-gray-400 text-sm mb-2">Growth Rate</p>
          <p className="text-3xl font-bold text-[#00FF94]">
            {growth > 0 ? "+" : ""}
            {growth.toFixed(1)}%
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <p className="text-gray-400 text-sm mb-2">Active Sources</p>
          <p className="text-3xl font-bold text-[#00FF94]">
            {new Set(yieldData.map((item) => item.source)).size}
          </p>
        </motion.div>
      </div>

      <YieldChart data={chartData} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Recent Yield Events</h2>
        <div className="space-y-3">
          {yieldData.slice(0, 5).map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg"
            >
              <div>
                <p className="text-white font-medium">{item.source}</p>
                <p className="text-gray-400 text-sm">
                  {new Date(parseInt(item.timestamp)).toLocaleString()}
                </p>
              </div>
              <p className="text-[#00FF94] font-bold">
                ${parseFloat(item.amount).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

