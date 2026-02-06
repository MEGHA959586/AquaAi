import React, { useState } from "react";
import { UserRole, RiskLevel } from "../types";
import { analyzeLeakData } from "../services/geminiService";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const mockSensorData = [
  { time: "10:00", pressure: 58 },
  { time: "10:05", pressure: 55 },
  { time: "10:10", pressure: 50 },
  { time: "10:15", pressure: 44 },
  { time: "10:20", pressure: 38 },
];

export default function Dashboard({ userRole }) {
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    const res = await analyzeLeakData(mockSensorData);
    setAiResult(res);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 space-y-6">
      <h1 className="text-2xl font-bold">AquaSense Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Live Pressure Readings</h2>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockSensorData}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="pressure" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-xl shadow space-y-3">
          <h2 className="font-semibold">AI Leak Detection</h2>

          <button
            onClick={runAnalysis}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {loading ? "Analyzing..." : "Run AI Scan"}
          </button>

          {aiResult && (
            <div className="mt-4 space-y-2">
              <p>
                <b>Leak Detected:</b> {aiResult.isLeakDetected ? "Yes" : "No"}
              </p>
              <p>
                <b>Confidence:</b> {Math.round(aiResult.confidence * 100)}%
              </p>
              <p>
                <b>Area:</b> {aiResult.predictedArea}
              </p>
              <p className="text-sm text-gray-600">
                {aiResult.analysisSummary}
              </p>
            </div>
          )}
        </div>
      </div>

      {userRole === UserRole.MUNICIPAL_AUTHORITY && (
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-2">City Risk Level</h2>
          <span className="px-3 py-1 rounded-full bg-red-100 text-red-600">
            {RiskLevel.CRITICAL}
          </span>
        </div>
      )}
    </div>
  );
}
