import React from 'react';
import { KPI } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatsCardProps {
  kpi: KPI;
}

const StatsCardBase: React.FC<StatsCardProps> = ({ kpi }) => {
  const getTrendIcon = () => {
    if (!kpi.trend) return null;
    if (kpi.trend === 'up') return <TrendingUp size={16} className="text-green-600" />;
    if (kpi.trend === 'down') return <TrendingDown size={16} className="text-red-600" />;
    return <Minus size={16} className="text-gray-400" />;
  };

  const getTrendColor = () => {
     if (!kpi.trend) return 'text-gray-500';
     if (kpi.trend === 'up') return 'text-green-600 bg-green-50';
     if (kpi.trend === 'down') return 'text-red-600 bg-red-50';
     return 'text-gray-500 bg-gray-50';
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide">{kpi.label}</h3>
        {kpi.trend && (
            <div className={`p-1 rounded-full ${getTrendColor()}`}>
                {getTrendIcon()}
            </div>
        )}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-800">{kpi.value}</span>
        {kpi.change && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                kpi.trend === 'up' ? 'text-green-700 bg-green-100' : 
                kpi.trend === 'down' ? 'text-red-700 bg-red-100' : 'text-slate-600 bg-slate-100'
            }`}>
            {kpi.change}
            </span>
        )}
      </div>
      {kpi.subtext && (
        <p className="text-xs text-slate-400 mt-2">{kpi.subtext}</p>
      )}
    </div>
  );
};

export const StatsCard = React.memo(StatsCardBase);
