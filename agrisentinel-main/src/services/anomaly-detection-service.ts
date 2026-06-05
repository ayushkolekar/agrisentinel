/**
 * @fileOverview Refined anomaly detection service for agricultural CSV data.
 * 
 * Specifically detects 4 types:
 * 1. Extreme numerical anomalies (Outliers) - Values > 3 standard deviations from mean
 * 2. Missing values (Nulls) - Empty fields or 'null' strings
 * 3. Swapped categories (Swapped) - Values that appear extremely rarely or are structurally misplaced
 * 4. Logical anomalies (Logical) - Rainfall > 1000 AND Yield < 0, or impossible physical values
 */

type Anomaly = {
  series: string;
  value: number | string | null;
  index: number;
  type: 'outlier' | 'missing' | 'swapped' | 'logical';
  description: string;
};

interface ParsedRow {
  [key: string]: string | number | null;
}

function parseCsvData(csvData: string): ParsedRow[] {
  if (!csvData) return [];
  const lines = csvData.trim().split('\n');
  if (lines.length < 2) return [];

  const firstLine = lines[0];
  const delimiter = firstLine.includes('\t') ? '\t' : ',';
  const headers = firstLine.split(delimiter).map(h => h.trim());
  const rows: ParsedRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(delimiter);
    const row: ParsedRow = {};
    headers.forEach((header, index) => {
      let value = values[index]?.trim();
      if (value === undefined || value === null || ['null', 'undefined', 'nan', 'na', '', 'None'].includes(value.toLowerCase())) {
        row[header] = null;
      } else if (['Rainfall_mm', 'Temperature_Celsius', 'Days_to_Harvest', 'Yield_tons_per_hectare'].includes(header)) {
        const numValue = parseFloat(value);
        row[header] = isNaN(numValue) ? null : numValue;
      } else {
        row[header] = value;
      }
    });
    rows.push(row);
  }
  return rows;
}

function detectSwappedCategories(data: ParsedRow[], column: string): Anomaly[] {
  const anomalies: Anomaly[] = [];
  const counts: Record<string, number> = {};
  
  data.forEach(row => {
    const val = String(row[column] || 'null');
    counts[val] = (counts[val] || 0) + 1;
  });

  const total = data.length;
  // A threshold for identifying rare categories that might be "swapped" or mis-entered
  // If a category appears in less than 3 occurrences in a larger dataset, it's flagged.
  Object.entries(counts).forEach(([val, count]) => {
    if (count <= 2 && total > 50 && val !== 'null' && val !== 'None') {
      data.forEach((row, index) => {
        if (String(row[column]) === val) {
          anomalies.push({
            series: column,
            value: val,
            index: index + 1,
            type: 'swapped',
            description: `Swapped Category: "${val}" appears only ${count} time(s). This is likely an error or a misplaced value.`
          });
        }
      });
    }
  });

  return anomalies;
}

function detectLogicalAnomalies(data: ParsedRow[]): Anomaly[] {
  const anomalies: Anomaly[] = [];
  
  data.forEach((row, index) => {
    const rain = row['Rainfall_mm'];
    const yieldVal = row['Yield_tons_per_hectare'];
    const temp = row['Temperature_Celsius'];

    // 1. Injected Logical Anomaly: High Rain but Negative Yield
    if (typeof rain === 'number' && typeof yieldVal === 'number') {
      if (rain > 1200 && yieldVal < 0) {
        anomalies.push({
          series: 'Yield_tons_per_hectare',
          value: yieldVal,
          index: index + 1,
          type: 'logical',
          description: `Logical Anomaly: Negative yield (${yieldVal.toFixed(2)}) reported during extreme rainfall (${rain.toFixed(1)}mm).`
        });
      }
    }

    // 2. Physical impossibility: Extreme Temps
    if (typeof temp === 'number' && (temp > 50 || temp < -30)) {
        anomalies.push({
          series: 'Temperature_Celsius', value: temp, index: index + 1, type: 'logical',
          description: `Logical Anomaly: Temperature (${temp.toFixed(1)}°C) is biologically impossible for crop growth.`
        });
    }

    // 3. Physical impossibility: Negative Rain
    if (typeof rain === 'number' && rain < 0) {
        anomalies.push({
          series: 'Rainfall_mm', value: rain, index: index + 1, type: 'logical',
          description: `Logical Anomaly: Impossible negative rainfall value reported.`
        });
    }
  });
  return anomalies;
}

export async function detectAnomaliesInTimeSeries(csvData: string): Promise<Anomaly[]> {
  try {
    const data = parseCsvData(csvData);
    if (data.length === 0) return [];

    let allAnomalies: Anomaly[] = [];

    // 1. Missing Values
    data.forEach((row, index) => {
      ['Rainfall_mm', 'Soil_Type', 'Weather_Condition', 'Crop', 'Temperature_Celsius'].forEach(col => {
        if (row[col] === null || row[col] === undefined) {
          allAnomalies.push({
            series: col, value: null, index: index + 1, type: 'missing',
            description: `Missing Value: Entry for ${col} is absent in row ${index + 1}.`
          });
        }
      });
    });

    // 2. Extreme Numerical Outliers (3 Sigma)
    ['Rainfall_mm', 'Temperature_Celsius', 'Yield_tons_per_hectare'].forEach(col => {
      const values = data.map(r => r[col] as number).filter(v => typeof v === 'number');
      if (values.length < 10) return;
      
      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      const std = Math.sqrt(values.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / values.length);
      
      data.forEach((row, index) => {
        const v = row[col];
        if (typeof v === 'number' && Math.abs(v - mean) > 3 * std) {
          allAnomalies.push({
            series: col, value: v, index: index + 1, type: 'outlier',
            description: `Extreme Numerical Anomaly: Value ${v.toFixed(2)} is statistically abnormal.`
          });
        }
      });
    });

    // 3. Swapped Categories
    ['Weather_Condition', 'Soil_Type', 'Crop'].forEach(col => {
      allAnomalies = allAnomalies.concat(detectSwappedCategories(data, col));
    });

    // 4. Logical Anomalies
    allAnomalies = allAnomalies.concat(detectLogicalAnomalies(data));

    return allAnomalies;
  } catch (err) {
    console.error("Anomaly Detection Service Error:", err);
    return [];
  }
}
