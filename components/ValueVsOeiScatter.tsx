import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ZAxis, Legend } from 'recharts';
import { COLORS } from '../constants';
import { CustomerHealthData } from '../types';

interface Props {
  data: CustomerHealthData[];
}

const ValueVsOeiScatter: React.FC<Props> = ({ data }) => {
  // We need to format data for tooltip access
  const processedData = data.map(d => ({
    x: d.Customer_Value_Score,
    y: d.OEI_Score,
    z: 1,
    status: d.Health_Status,
    name: d.Company_Name,
    segment: d.Segment
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-100 shadow-lg rounded-lg text-sm">
          <p className="font-bold">{data.name}</p>
          <p className="text-gray-600">{data.segment}</p>
          <div className="mt-2 border-t pt-2">
            <p><span className="font-semibold">Value Score:</span> {data.x.toFixed(1)}</p>
            <p><span className="font-semibold">OEI Score:</span> {data.y.toFixed(1)}</p>
            <p><span className="font-semibold">Status:</span> <span style={{color: COLORS[data.status as keyof typeof COLORS]}}>{data.status}</span></p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Customer Value vs. OEI</h3>
      </div>
      
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Value Score" 
              unit="" 
              label={{ value: 'Customer Value Score (EV–XV–RV Composite, 0–100)', position: 'insideBottom', offset: -25 }} 
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="OEI Score" 
              unit="" 
              label={{ value: 'Onboarding Effectiveness Index (OEI, 0–100)', angle: -90, position: 'insideLeft', offset: 0 }} 
            />
            <ZAxis type="number" dataKey="z" range={[50, 50]} />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
            <Legend verticalAlign="top" height={36}/>
            
            {/* We render separate scatters to create legend items, but strictly rely on the data loop for coloring points if merged */}
             <Scatter name="Green Customers" data={processedData.filter(d => d.status === 'Green')} fill={COLORS.Green} />
             <Scatter name="Yellow Customers" data={processedData.filter(d => d.status === 'Yellow')} fill={COLORS.Yellow} />
             <Scatter name="Red Customers" data={processedData.filter(d => d.status === 'Red')} fill={COLORS.Red} />

          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-500 mt-2 text-center">Identify customers with onboarding success but low value realization</p>
    </div>
  );
};

export default ValueVsOeiScatter;