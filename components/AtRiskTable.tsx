import React from 'react';
import { CustomerHealthData } from '../types';
import { COLORS } from '../constants';

interface Props {
  data: CustomerHealthData[];
}

const AtRiskTable: React.FC<Props> = ({ data }) => {
  // Sort by Health Score (ascending) and take top 10
  const sortedData = [...data].sort((a, b) => a.Health_Score - b.Health_Score).slice(0, 10);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800">Top 10 At-Risk Customers</h3>
        <p className="text-sm text-gray-500">Immediate action list required for CSM intervention</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Segment</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value Score</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">OEI Score</th>
               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Health Score</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedData.map((row) => (
              <tr key={row.Company_ID} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.Company_Name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.Segment}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.Customer_Value_Score.toFixed(1)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.OEI_Score.toFixed(1)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{row.Health_Score.toFixed(1)}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span 
                    className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                    style={{
                        backgroundColor: `${COLORS[row.Health_Status]}20`, // 20% opacity hex
                        color: COLORS[row.Health_Status]
                    }}
                  >
                    {row.Health_Status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AtRiskTable;