/**
 * Utility functions to generate chart data from electric vehicle CSV data
 */

export function generateEVChartData(data) {
  if (!data || data.length === 0) {
    return {
      rangeDistribution: [],
      makeDistribution: [],
      eligibilityTrend: [],
      locationDistribution: [],
    };
  }

  // Generate range distribution data
  const rangeDistribution = generateRangeDistribution(data);

  // Generate make distribution data
  const makeDistribution = generateMakeDistribution(data);

  // Generate eligibility trend data
  const eligibilityTrend = generateEligibilityTrend(data);

  // Generate location distribution data
  const locationDistribution = generateLocationDistribution(data);

  return {
    rangeDistribution,
    makeDistribution,
    eligibilityTrend,
    locationDistribution,
  };
}

function generateRangeDistribution(data) {
  const ranges = data
    .map((vehicle) => parseInt(vehicle.target) || 0)
    .filter((range) => range > 0);

  if (ranges.length === 0) {
    return [];
  }

  const rangeGroups = {
    "0-100": 0,
    "101-200": 0,
    "201-300": 0,
    "301-400": 0,
    "400+": 0,
  };

  ranges.forEach((range) => {
    if (range <= 100) rangeGroups["0-100"]++;
    else if (range <= 200) rangeGroups["101-200"]++;
    else if (range <= 300) rangeGroups["201-300"]++;
    else if (range <= 400) rangeGroups["301-400"]++;
    else rangeGroups["400+"]++;
  });

  return Object.entries(rangeGroups)
    .filter(([_, count]) => count > 0) // Only include ranges with data
    .map(([range, count]) => ({
      range,
      count,
      percentage: Math.round((count / ranges.length) * 100),
    }));
}

function generateMakeDistribution(data) {
  if (!data || data.length === 0) {
    return [];
  }

  const makeCounts = {};
  data.forEach((vehicle) => {
    const make = vehicle.make || "Unknown";
    makeCounts[make] = (makeCounts[make] || 0) + 1;
  });

  return Object.entries(makeCounts)
    .map(([make, count]) => ({
      make,
      count,
      percentage: Math.round((count / data.length) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5); // Top 5 makes
}

function generateEligibilityTrend(data) {
  if (!data || data.length === 0) {
    return [];
  }

  const eligibleCount = data.filter(
    (vehicle) => vehicle.status === "Clean Alternative Fuel Vehicle Eligible"
  ).length;

  const unknownCount = data.filter(
    (vehicle) =>
      vehicle.status ===
      "Eligibility unknown as battery range has not been researched"
  ).length;

  const notEligibleCount = data.filter(
    (vehicle) => vehicle.status === "Not eligible due to low battery range"
  ).length;

  const result = [];

  if (eligibleCount > 0) {
    result.push({
      category: "Eligible",
      count: eligibleCount,
      percentage: Math.round((eligibleCount / data.length) * 100),
    });
  }

  if (unknownCount > 0) {
    result.push({
      category: "Unknown",
      count: unknownCount,
      percentage: Math.round((unknownCount / data.length) * 100),
    });
  }

  if (notEligibleCount > 0) {
    result.push({
      category: "Not Eligible",
      count: notEligibleCount,
      percentage: Math.round((notEligibleCount / data.length) * 100),
    });
  }

  return result;
}

function generateLocationDistribution(data) {
  if (!data || data.length === 0) {
    return [];
  }

  const locationCounts = {};
  data.forEach((vehicle) => {
    const city = vehicle.city || "Unknown";
    const state = vehicle.state || "Unknown";
    const location = `${city}, ${state}`;
    locationCounts[location] = (locationCounts[location] || 0) + 1;
  });

  return Object.entries(locationCounts)
    .map(([location, count]) => ({
      location,
      count,
      percentage: Math.round((count / data.length) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6); // Top 6 locations
}

export function generateTimeSeriesData(data) {
  if (!data || data.length === 0) {
    return [];
  }

  // Generate mock time series data based on vehicle model years
  const yearCounts = {};
  data.forEach((vehicle) => {
    const year = vehicle.modelYear || "2020";
    yearCounts[year] = (yearCounts[year] || 0) + 1;
  });

  const sortedYears = Object.keys(yearCounts).sort();
  const timeSeriesData = [];

  sortedYears.forEach((year) => {
    const count = yearCounts[year];
    timeSeriesData.push({
      date: `${year}-01-01`,
      vehicles: count,
      cumulative:
        timeSeriesData.length > 0
          ? timeSeriesData[timeSeriesData.length - 1].cumulative + count
          : count,
    });
  });

  return timeSeriesData;
}
