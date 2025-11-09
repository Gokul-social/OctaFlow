"use client";

import { motion } from "framer-motion";
import { getImpactBadge } from "@/lib/impactUtils";

interface ImpactCardProps {
  programName: string;
  score: number;
  output: number;
  capital: number;
  engagement: number;
}

export default function ImpactCard({
  programName,
  score,
  output,
  capital,
  engagement,
}: ImpactCardProps) {
  const impact = getImpactBadge(score);

  const badgeColors = {
    high: "bg-green-500/20 text-green-400 border-green-500/50",
    moderate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    low: "bg-red-500/20 text-red-400 border-red-500/50",
  };

  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-[#00FF94]/50 transition-colors"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">{programName}</h3>
          <div
            className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-sm ${badgeColors[impact.badge]}`}
          >
            <span>{impact.emoji}</span>
            <span>{impact.label}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="relative w-24 h-24">
          <svg className="transform -rotate-90 w-24 h-24">
            <circle
              cx="48"
              cy="48"
              r="45"
              stroke="#374151"
              strokeWidth="6"
              fill="none"
            />
            <motion.circle
              cx="48"
              cy="48"
              r="45"
              stroke="#00FF94"
              strokeWidth="6"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-[#00FF94]">{score}</span>
          </div>
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Output:</span>
            <span className="text-white font-medium">${output.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Capital:</span>
            <span className="text-white font-medium">${capital.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Engagement:</span>
            <span className="text-white font-medium">{engagement.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

