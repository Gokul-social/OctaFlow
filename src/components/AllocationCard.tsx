"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, CheckCircle } from "lucide-react";

interface AllocationCardProps {
  programName: string;
  amount: number;
  category: string;
  status: "active" | "completed" | "pending";
  timestamp: string;
}

export default function AllocationCard({
  programName,
  amount,
  category,
  status,
  timestamp,
}: AllocationCardProps) {
  const statusConfig = {
    active: {
      icon: TrendingUp,
      color: "text-green-400",
      bgColor: "bg-green-500/20",
      label: "Active",
    },
    completed: {
      icon: CheckCircle,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
      label: "Completed",
    },
    pending: {
      icon: Clock,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20",
      label: "Pending",
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-[#00FF94]/50 transition-colors"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{programName}</h3>
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 bg-[#00FF94]/20 text-[#00FF94] rounded-full text-xs font-medium">
              {category}
            </span>
            <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.color}`}>
              <Icon size={14} />
              <span>{config.label}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">Allocated Amount</p>
          <p className="text-2xl font-bold text-[#00FF94]">
            ${amount.toLocaleString()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">
            {new Date(parseInt(timestamp)).toLocaleDateString()}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

