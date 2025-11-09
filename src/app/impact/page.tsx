"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ImpactCard from "@/components/ImpactCard";
import Loader from "@/components/Loader";
import { getImpactBadge } from "@/lib/impactUtils";

interface ImpactData {
  id: string;
  programName: string;
  output: number;
  capital: number;
  engagement: number;
  score: number;
}

export default function ImpactPage() {
  const [impactData, setImpactData] = useState<ImpactData[]>([]);
  const [loading, setLoading] = useState(true);
  const [averageScore, setAverageScore] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
        const response = await fetch(`${apiUrl}/api/impact`);
        const result = await response.json();
        if (result.success) {
          setImpactData(result.data || []);
          const avg =
            result.data?.reduce(
              (sum: number, item: ImpactData) => sum + item.score,
              0
            ) / result.data?.length || 0;
          setAverageScore(avg);
        }
      } catch (error) {
        console.error("Error fetching impact data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  const highImpact = impactData.filter((item) => item.score >= 80).length;
  const moderateImpact = impactData.filter(
    (item) => item.score >= 50 && item.score < 80
  ).length;
  const lowImpact = impactData.filter((item) => item.score < 50).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-2">Impact Scoring</h1>
        <p className="text-gray-400">
          Measure real-world impact of funding programs with our scoring engine
        </p>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800"
        >
          <p className="text-gray-400 text-sm mb-2">Average Score</p>
          <p className="text-3xl font-bold text-[#00FF94]">
            {averageScore.toFixed(1)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-green-500/50"
        >
          <p className="text-gray-400 text-sm mb-2 flex items-center space-x-2">
            <span>🥇</span>
            <span>High Impact</span>
          </p>
          <p className="text-3xl font-bold text-green-400">{highImpact}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/50"
        >
          <p className="text-gray-400 text-sm mb-2 flex items-center space-x-2">
            <span>🥈</span>
            <span>Moderate</span>
          </p>
          <p className="text-3xl font-bold text-yellow-400">{moderateImpact}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-red-500/50"
        >
          <p className="text-gray-400 text-sm mb-2 flex items-center space-x-2">
            <span>🥉</span>
            <span>Needs Improvement</span>
          </p>
          <p className="text-3xl font-bold text-red-400">{lowImpact}</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 mb-8"
      >
        <h2 className="text-xl font-semibold text-white mb-4">
          How Impact Scoring Works
        </h2>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-400">
          <div>
            <p className="text-white font-medium mb-2">Efficiency Metric</p>
            <p>Output divided by capital invested to measure resource utilization</p>
          </div>
          <div>
            <p className="text-white font-medium mb-2">Engagement Factor</p>
            <p>Logarithmic scaling of community engagement and participation</p>
          </div>
          <div>
            <p className="text-white font-medium mb-2">Score Calculation</p>
            <p>Combined metrics scaled to 0-100 with badge classification</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <h2 className="text-2xl font-semibold text-white mb-6">Program Impact Scores</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {impactData.map((program) => (
            <ImpactCard
              key={program.id}
              programName={program.programName}
              score={program.score}
              output={program.output}
              capital={program.capital}
              engagement={program.engagement}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

