import { CustomerHealthData, ValueDatasetRow } from '../types';
import { RAW_HEALTH_SCORECARD_CSV, RAW_VALUE_CSV } from '../constants';

export const parseCSV = (csvText: string): any[] => {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  
  return lines.slice(1).map(line => {
    // Handle quotes in CSV if necessary, but this dataset is simple enough for split
    // For robust parsing we'd use a regex, but we'll stick to simple split for this demo data
    const values = line.split(',');
    const entry: any = {};
    headers.forEach((header, index) => {
      let val = values[index] ? values[index].trim() : '';
      // clean quotes
      if (val.startsWith('"') && val.endsWith('"')) {
        val = val.slice(1, -1);
      }
      entry[header] = val;
    });
    return entry;
  });
};

export const getProcessedData = (): CustomerHealthData[] => {
  const healthDataRaw = parseCSV(RAW_HEALTH_SCORECARD_CSV);
  const valueDataRaw = parseCSV(RAW_VALUE_CSV);

  // Create a map for Value Data for quick lookup
  const valueMap = new Map<string, ValueDatasetRow>();
  valueDataRaw.forEach((row: any) => {
    valueMap.set(row.Company_ID, {
      Company_ID: row.Company_ID,
      Value_Gap: parseFloat(row.Value_Gap),
      Value_Status: row.Value_Status
    });
  });

  // Merge Data
  return healthDataRaw.map((row: any) => {
    const valData = valueMap.get(row.Company_ID);
    return {
      Company_ID: row.Company_ID,
      Company_Name: row.Company_Name,
      Segment: row.Segment,
      Expected_Value: parseFloat(row.Expected_Value),
      Experienced_Value: parseFloat(row.Experienced_Value),
      Relationship_Value: parseFloat(row.Relationship_Value),
      Customer_Value_Score: parseFloat(row.Customer_Value_Score),
      OEI_Score: parseFloat(row.OEI_Score),
      Feature_Adoption_Score: parseFloat(row.Feature_Adoption_Score),
      Relationship_Score: parseFloat(row.Relationship_Score),
      Health_Score: parseFloat(row.Health_Score),
      Health_Status: row.Health_Status as 'Green' | 'Yellow' | 'Red',
      Value_Gap: valData ? valData.Value_Gap : 0
    };
  });
};