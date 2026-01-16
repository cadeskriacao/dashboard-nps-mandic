import React from 'react';
import { DashboardSectionData } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine, LabelList, ComposedChart } from 'recharts';

interface ChartSectionProps {
  data: DashboardSectionData;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-lg text-xs z-50">
        <p className="font-bold text-slate-700 mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
                {entry.name}: {entry.value}
            </p>
        ))}
        {data.zone && <p className="text-slate-500 mt-1">({data.zone})</p>}
      </div>
    );
  }
  return null;
};

const ChartSectionBase: React.FC<ChartSectionProps> = ({ data }) => {
  // Performance optimization: This component is expensive to render due to charts.
  // Using React.memo prevents re-renders when parent state (like sidebar toggle) changes but data doesn't.
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
      {/* NPS Evolution Chart */}
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-4 flex flex-wrap gap-2 items-center justify-between">
            Evolução do NPS
            <span className="text-[10px] sm:text-xs font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded whitespace-nowrap">Histórico Recente</span>
        </h3>
        <div className="h-60 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.npsHistory} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
              {data.npsHistory[data.npsHistory.length -1].target && (
                  <ReferenceLine y={data.npsHistory[data.npsHistory.length -1].target} stroke="#fbbf24" strokeDasharray="3 3" label={{ position: 'right', value: 'Meta', fill: '#d97706', fontSize: 10 }} />
              )}
              <Bar dataKey="value" name="NPS" radius={[4, 4, 0, 0]}>
                {data.npsHistory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === data.npsHistory.length - 1 ? '#1e3a8a' : '#94a3b8'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Distribution Chart */}
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            Distribuição
            <div className="flex flex-wrap gap-2 text-[10px] sm:text-xs">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div> Detratores</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-yellow-400"></div> Neutros</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"></div> Promotores</span>
            </div>
        </h3>
        <div className="h-60 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.distribution} margin={{ top: 20, right: 10, left: -20, bottom: 0 }} stackOffset="expand">
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="period" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(value) => `${value * 100}%`} />
              <Tooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
              <Bar dataKey="detractors" name="Detratores" stackId="a" fill="#ef4444" />
              <Bar dataKey="neutrals" name="Neutros" stackId="a" fill="#fbbf24" />
              <Bar dataKey="promoters" name="Promotores" stackId="a" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Period/Level Breakdown Chart (Area Specific) */}
      {data.npsByPeriod && (
        <div className="col-span-1 lg:col-span-2 bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-4">
                NPS por {data.id.includes('grad') ? 'Período' : 'Nível/Curso'} (2025.2)
            </h3>
            <div className="h-64 sm:h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data.npsByPeriod} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} interval={0} dy={5} />
                        <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                        <Tooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
                        {/* Comparison Bars if 2025.1 data exists */}
                        <Bar dataKey="2025.1" name="2025.1" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={20} />
                        <Bar dataKey="current" name="2025.2" fill="#1e3a8a" radius={[4, 4, 0, 0]} barSize={20}>
                             <LabelList dataKey="current" position="top" fill="#1e3a8a" fontSize={10} fontWeight="bold" />
                        </Bar>
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
      )}

      {/* Comparative NPS Chart (Global Only) */}
      {data.comparativeNPS && (
        <div className="col-span-1 lg:col-span-2 bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">
             <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                Comparativo por Área (2025.2)
                <div className="flex flex-wrap gap-2 text-[10px] sm:text-xs">
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"></div> Excelência</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-700"></div> Qualidade</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-yellow-400"></div> Aperfeiçoamento</span>
                </div>
            </h3>
            <div className="h-64 sm:h-80 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.comparativeNPS} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" domain={[0, 100]} hide />
                        <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 10, fill: '#334155', fontWeight: 500 }} axisLine={false} tickLine={false} />
                        <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                             <LabelList dataKey="value" position="right" fill="#334155" fontSize={12} fontWeight="bold" />
                             {data.comparativeNPS.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill as string} />
                             ))}
                        </Bar>
                    </BarChart>
                 </ResponsiveContainer>
            </div>
        </div>
      )}
    </div>
  );
};

export const ChartSection = React.memo(ChartSectionBase);
