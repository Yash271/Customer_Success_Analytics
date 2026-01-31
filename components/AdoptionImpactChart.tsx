import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { COLORS } from '../constants';

interface Props {
  data: { adoption: number; avgOei: number; count: number }[];
}

const AdoptionImpactChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Impact of Feature Adoption on OEI</h3>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
          >
            <CartesianGrid stroke="#f5f5f5" />
            <XAxis dataKey="adoption" label={{ value: 'Feature Adoption Score', position: 'insideBottom', offset: -10 }} />
            <YAxis yAxisId="left" label={{ value: 'Avg OEI Score', angle: -90, position: 'insideLeft' }} domain={[0, 100]} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Customer Count', angle: 90, position: 'insideRight' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend verticalAlign="top" />
            <Bar yAxisId="right" dataKey="count" barSize={40} fill={COLORS.Blue} opacity={0.3} name="Customer Count" />
            <Line yAxisId="left" type="monotone" dataKey="avgOei" stroke={COLORS.Green} strokeWidth={3} name="Avg OEI Score" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-500 mt-2 text-center">Higher early feature adoption strongly correlates with better onboarding effectiveness</p>
    </div>
  );
};

export default AdoptionImpactChart;