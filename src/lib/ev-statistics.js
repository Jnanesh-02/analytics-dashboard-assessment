/**
 * Utility functions to calculate statistics from electric vehicle CSV data
 */

export function calculateEVStatistics(data) {
  if (!data || data.length === 0) {
    return {
      totalVehicles: 0,
      eligibleVehicles: 0,
      averageRange: 0,
      topMake: "N/A",
      totalValue: 0,
      eligiblePercentage: 0,
      rangeTrend: "stable",
    };
  }

  // Calculate total vehicles
  const totalVehicles = data.length;

  // Calculate eligible vehicles (Clean Alternative Fuel Vehicle Eligible)
  const eligibleVehicles = data.filter(
    (vehicle) => vehicle.status === "Clean Alternative Fuel Vehicle Eligible"
  ).length;

  // Calculate average electric range
  const validRanges = data
    .map((vehicle) => parseInt(vehicle.target) || 0)
    .filter((range) => range > 0);

  const averageRange =
    validRanges.length > 0
      ? Math.round(
          validRanges.reduce((sum, range) => sum + range, 0) /
            validRanges.length
        )
      : 0;

  // Find top make
  const makeCounts = {};
  data.forEach((vehicle) => {
    const make = vehicle.reviewer || vehicle.make || "Unknown";
    makeCounts[make] = (makeCounts[make] || 0) + 1;
  });

  const topMake = Object.keys(makeCounts).reduce(
    (a, b) => (makeCounts[a] > makeCounts[b] ? a : b),
    "Unknown"
  );

  // Calculate total value (sum of Base MSRP)
  const totalValue = data.reduce((sum, vehicle) => {
    const msrp = parseInt(vehicle.limit) || 0;
    return sum + msrp;
  }, 0);

  // Calculate eligible percentage
  const eligiblePercentage =
    totalVehicles > 0
      ? Math.round((eligibleVehicles / totalVehicles) * 100)
      : 0;

  // Determine range trend (simplified - could be enhanced with historical data)
  const rangeTrend =
    averageRange > 200 ? "up" : averageRange > 100 ? "stable" : "down";

  return {
    totalVehicles,
    eligibleVehicles,
    averageRange,
    topMake,
    totalValue,
    eligiblePercentage,
    rangeTrend,
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(number) {
  return new Intl.NumberFormat("en-US").format(number);
}
