export interface CustomerHealthData {
  Company_ID: string;
  Company_Name: string;
  Segment: string;
  Expected_Value: number;
  Experienced_Value: number;
  Relationship_Value: number;
  Customer_Value_Score: number;
  OEI_Score: number;
  Feature_Adoption_Score: number;
  Relationship_Score: number;
  Health_Score: number;
  Health_Status: 'Green' | 'Yellow' | 'Red';
  Value_Gap?: number; // Merged from Value Dataset
}

export interface ValueDatasetRow {
  Company_ID: string;
  Value_Gap: number;
  Value_Status: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  fill?: string;
  [key: string]: any;
}