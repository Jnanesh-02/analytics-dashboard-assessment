/**
 * CSV Parser utility to convert CSV data to the format expected by the DataTable component
 */

export function parseCSV(csvText) {
  const lines = csvText.trim().split("\n");
  const headers = lines[0].split(",").map((header) => header.trim());

  const data = lines.slice(1).map((line, index) => {
    const values = line.split(",").map((value) => value.trim());
    const row = {};

    headers.forEach((header, i) => {
      row[header] = values[i] || "";
    });

    // Add an ID for each row (required by the DataTable component)
    row.id = index + 1;

    return row;
  });

  return data;
}

/**
 * Transform CSV data to match the expected DataTable format
 * Maps CSV columns to the expected structure
 */
export function transformCSVData(csvData) {
  return csvData.map((row, index) => ({
    id: index + 1,
    header: row["VIN (1-10)"] || `Vehicle ${index + 1}`,
    type: row["Electric Vehicle Type"] || "Unknown",
    status:
      row["Clean Alternative Fuel Vehicle (CAFV) Eligibility"] || "Unknown",
    target: row["Electric Range"] || "0",
    limit: row["Base MSRP"] || "0",
    reviewer: row["Make"] || "Unknown",
    // Additional CSV fields for reference
    county: row["County"] || "",
    city: row["City"] || "",
    state: row["State"] || "",
    postalCode: row["Postal Code"] || "",
    modelYear: row["Model Year"] || "",
    make: row["Make"] || "",
    model: row["Model"] || "",
    legislativeDistrict: row["Legislative District"] || "",
    dolVehicleId: row["DOL Vehicle ID"] || "",
    vehicleLocation: row["Vehicle Location"] || "",
    electricUtility: row["Electric Utility"] || "",
    censusTract: row["2020 Census Tract"] || "",
  }));
}
