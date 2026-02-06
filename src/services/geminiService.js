export const analyzeLeakData = async (data) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    isLeakDetected: true,
    confidence: 0.91,
    predictedArea: "Zone B - Main Pipeline",
    analysisSummary:
      "Pressure anomalies detected over time. Pattern matches historical leak signatures in main pipeline joints.",
  };
};
