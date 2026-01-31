import React, { useMemo } from 'react';
import { getProcessedData } from './utils/dataParser';
import HealthDistributionChart from './components/HealthDistributionChart';
import SegmentHealthChart from './components/SegmentHealthChart';
import ValueVsOeiScatter from './components/ValueVsOeiScatter';
import ValueGapChart from './components/ValueGapChart';
import AdoptionImpactChart from './components/AdoptionImpactChart';
import AtRiskTable from './components/AtRiskTable';
import { Activity, Users, AlertTriangle, TrendingUp } from 'lucide-react';

const App: React.FC = () => {
  const data = useMemo(() => getProcessedData(), []);

  // --- Aggregations for Charts ---

  // 1. Health Distribution
  const healthDist = useMemo(() => {
    const counts = { Green: 0, Yellow: 0, Red: 0 };
    data.forEach(d => {
      if (counts[d.Health_Status] !== undefined) {
        counts[d.Health_Status]++;
      }
    });
    return Object.keys(counts).map(key => ({ name: key, value: counts[key as keyof typeof counts] }));
  }, [data]);

  // 2. Avg Health by Segment
  const segmentHealth = useMemo(() => {
    const segments: Record<string, { total: number; count: number }> = {};
    data.forEach(d => {
      if (!segments[d.Segment]) segments[d.Segment] = { total: 0, count: 0 };
      segments[d.Segment].total += d.Health_Score;
      segments[d.Segment].count += 1;
    });
    return Object.keys(segments)
      .map(seg => ({ name: seg, value: parseFloat((segments[seg].total / segments[seg].count).toFixed(1)) }))
      .sort((a, b) => b.value - a.value);
  }, [data]);

  // 3. Value Gap vs Health Status
  const valueGapStats = useMemo(() => {
      const stats: Record<string, { total: number; count: number }> = { Green: {total:0, count:0}, Yellow: {total:0, count:0}, Red: {total:0, count:0} };
      data.forEach(d => {
          if (stats[d.Health_Status]) {
              stats[d.Health_Status].total += (d.Value_Gap || 0);
              stats[d.Health_Status].count++;
          }
      });
      return Object.keys(stats).map(status => ({
          name: status,
          avg: parseFloat((stats[status].total / stats[status].count).toFixed(2)),
          // We aren't calculating full quartiles here for simplicitly, just Average to show the trend
          min: 0, q1: 0, median: 0, q3: 0, max: 0 
      }));
  }, [data]);

  // 4. Adoption vs OEI
  const adoptionImpact = useMemo(() => {
      const grouping: Record<number, { totalOei: number, count: number }> = {};
      data.forEach(d => {
          const score = d.Feature_Adoption_Score;
          if (!grouping[score]) grouping[score] = { totalOei: 0, count: 0 };
          grouping[score].totalOei += d.OEI_Score;
          grouping[score].count++;
      });
      return Object.keys(grouping).map(key => {
          const k = parseInt(key);
          return {
              adoption: k,
              avgOei: parseFloat((grouping[k].totalOei / grouping[k].count).toFixed(1)),
              count: grouping[k].count
          };
      }).sort((a, b) => a.adoption - b.adoption);
  }, [data]);

  // Summary Metrics
  const totalCustomers = data.length;
  const avgHealthScore = (data.reduce((acc, curr) => acc + curr.Health_Score, 0) / totalCustomers).toFixed(1);
  const atRiskCount = healthDist.find(h => h.name === 'Red')?.value || 0;
  const atRiskPercent = ((atRiskCount / totalCustomers) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Customer Success Analytics</h1>
            <p className="text-slate-500 mt-1">Portfolio Health & Risk Assessment Dashboard</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-2">
            <span className="bg-white px-4 py-2 rounded shadow-sm text-sm font-medium border border-slate-200">
              Data Snapshot: 31 Jan 2026
            </span>
          </div>
        </header>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Customers</p>
              <p className="text-2xl font-bold text-slate-900">{totalCustomers}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full text-blue-600">
              <Users size={24} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Avg. Health Score</p>
              <p className="text-2xl font-bold text-slate-900">{avgHealthScore}</p>
            </div>
            <div className={`p-3 rounded-full ${Number(avgHealthScore) > 60 ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
              <Activity size={24} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1">
                <p className="text-sm font-medium text-slate-500">At-Risk Customers</p>
              </div>
              <p className="text-2xl font-bold text-red-600">{atRiskCount}</p>
              <div className="flex flex-col">
                <p className="text-xs text-red-400">{atRiskPercent}% of portfolio</p>
                <p className="text-[10px] text-slate-400 mt-1 italic">At-Risk = Red Health Status Customers</p>
              </div>
            </div>
            <div className="p-3 bg-red-50 rounded-full text-red-600">
              <AlertTriangle size={24} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Avg Feature Adoption</p>
              <p className="text-2xl font-bold text-indigo-600">
                  {/* Quick calc for Avg Adoption */}
                  {(data.reduce((acc, c) => acc + c.Feature_Adoption_Score, 0) / totalCustomers).toFixed(0)}%
              </p>
            </div>
            <div className="p-3 bg-indigo-50 rounded-full text-indigo-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>

        {/* Row 1: High Level Health Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
             <HealthDistributionChart data={healthDist} />
          </div>
          <div className="lg:col-span-2">
             <SegmentHealthChart data={segmentHealth} />
          </div>
        </div>

        {/* Row 2: Deep Dive Value & OEI */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <ValueVsOeiScatter data={data} />
           <ValueGapChart data={valueGapStats} />
        </div>

        {/* Row 3: Drivers */}
        <div className="grid grid-cols-1 gap-6">
            <AdoptionImpactChart data={adoptionImpact} />
        </div>

        {/* Row 4: Actionable List */}
        <div>
           <AtRiskTable data={data} />
        </div>

        {/* Footer for Project Submission */}
        <footer className="mt-12 pt-6 border-t border-slate-200 text-center text-slate-500 text-sm pb-4">
          <p className="mb-1">Project Submission by <span className="font-semibold text-slate-700">Yash Gajakosh</span> (Roll No: <span className="font-mono text-slate-600">M121-24</span>)</p>
          <p>Subject: <span className="font-semibold text-slate-700">Customer Success Management</span></p>
        </footer>

      </div>
    </div>
  );
};

export default App;