import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { COLORS } from '../constants';

interface Props {
  data: { name: string; min: number; q1: number; median: number; q3: number; max: number; avg: number }[];
}

// Simplified to Avg Value Gap per Health Status for readability as box plots are complex in basic Recharts
const ValueGapChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Avg. Value Gap vs. Health Status</h3>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis label={{ value: 'Avg Value Gap (XV - EV)', angle: -90, position: 'insideLeft' }}/>
            <Tooltip 
               cursor={{fill: '#f3f4f6'}}
               contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <ReferenceLine y={0} stroke="#000" />
            <Bar dataKey="avg" name="Avg Value Gap">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || COLORS.Blue} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-500 mt-2 text-center">Confirms that health classification reflects customer value realization gaps</p>
    </div>
  );
};

export default ValueGapChart;