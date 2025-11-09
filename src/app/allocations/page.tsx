"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AllocationCard from "@/components/AllocationCard";
import Loader from "@/components/Loader";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface AllocationData {
  id: string;
  programId: string;
  programName: string;
  amount: string;
  category: string;
  timestamp: string;
}

const COLORS = ["#00FF94", "#00e685", "#00cc77", "#00b369", "#00995c"];

export default function AllocationsPage() {
  const [allocations, setAllocations] = useState<AllocationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [totalAllocated, setTotalAllocated] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    async function fetchData() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
        const response = await fetch(`${apiUrl}/api/yield/allocations`);
        const result = await response.json();
        if (result.success) {
          setAllocations(result.data.allocations || []);
          const total = result.data.allocations?.reduce(
            (sum: number, item: AllocationData) => sum + parseFloat(item.amount),
            0
          ) || 0;
          setTotalAllocated(total);
        }
      } catch (error) {
        console.error("Error fetching allocations data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  // Prepare data for pie chart
  const categoryData = allocations.reduce((acc, item) => {
    const existing = acc.find((c) => c.name === item.category);
    if (existing) {
      existing.value += parseFloat(item.amount);
    } else {
      acc.push({ name: item.category, value: parseFloat(item.amount) });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  // Determine status based on timestamp (mock logic)
  const getStatus = (timestamp: string): "active" | "completed" | "pending" => {
    const daysAgo = (Date.now() - parseInt(timestamp)) / (1000 * 60 * 60 * 24);
    if (daysAgo < 30) return "active";
    if (daysAgo < 90) return "completed";
    return "pending";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-2">Allocations</h1>
        <p className="text-gray-400">
          View how yield is distributed across funding programs
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <p className="text-gray-400 text-sm mb-2">Total Allocated</p>
          <p className="text-3xl font-bold text-[#00FF94]">
            ${totalAllocated.toLocaleString()}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <p className="text-gray-400 text-sm mb-2">Active Programs</p>
          <p className="text-3xl font-bold text-[#00FF94]">
            {allocations.filter((a) => getStatus(a.timestamp) === "active").length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <p className="text-gray-400 text-sm mb-2">Categories</p>
          <p className="text-3xl font-bold text-[#00FF94]">
            {new Set(allocations.map((a) => a.category)).size}
          </p>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <h2 className="text-xl font-semibold text-white mb-4">
            Allocation by Category
          </h2>
          {mounted && categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#00FF94",
                  }}
                  formatter={(value: any) => `$${value.toLocaleString()}`}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 bg-gray-800/50 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Loading chart...</p>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <h2 className="text-xl font-semibold text-white mb-4">
            Category Breakdown
          </h2>
          <div className="space-y-3">
            {categoryData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-white">{item.name}</span>
                </div>
                <span className="text-[#00FF94] font-medium">
                  ${item.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <h2 className="text-2xl font-semibold text-white mb-6">Funding Programs</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allocations.map((allocation) => (
            <AllocationCard
              key={allocation.id}
              programName={allocation.programName}
              amount={parseFloat(allocation.amount)}
              category={allocation.category}
              status={getStatus(allocation.timestamp)}
              timestamp={allocation.timestamp}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

