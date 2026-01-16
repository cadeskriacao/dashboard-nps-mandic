import React from 'react';
import { DashboardSectionData, ActionPlanItem, Priority } from '../types';
import { ClipboardList } from 'lucide-react';

interface ActionPlanSectionProps {
  data: DashboardSectionData;
}

const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const styles = {
    MUST: 'bg-red-100 text-red-700 border-red-200',
    SHOULD: 'bg-amber-100 text-amber-700 border-amber-200',
    COULD: 'bg-blue-100 text-blue-700 border-blue-200',
    WONT: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  const labels = {
    MUST: 'Must Have',
    SHOULD: 'Should Have',
    COULD: 'Could Have',
    WONT: "Won't Have",
  };

  return (
    <span className={`px-2 py-1 rounded text-[10px] sm:text-xs font-bold border ${styles[priority]} whitespace-nowrap`}>
      {labels[priority]}
    </span>
  );
};

const ActionPlanSectionBase: React.FC<ActionPlanSectionProps> = ({ data }) => {
  if (!data.actionPlans || data.actionPlans.length === 0) return null;

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <div className="bg-indigo-100 p-2 rounded-lg text-indigo-700">
          <ClipboardList size={24} />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-slate-800">Plano de Ação (MoSCoW)</h3>
      </div>

      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
            <table className="min-w-full text-left border-collapse">
            <thead>
                <tr className="border-b border-slate-200">
                <th className="py-3 px-2 sm:px-4 text-[10px] sm:text-xs font-semibold text-slate-500 uppercase whitespace-nowrap">Prioridade</th>
                <th className="py-3 px-2 sm:px-4 text-[10px] sm:text-xs font-semibold text-slate-500 uppercase min-w-[200px]">Dor / Problema</th>
                <th className="py-3 px-2 sm:px-4 text-[10px] sm:text-xs font-semibold text-slate-500 uppercase min-w-[250px]">Ação Corretiva</th>
                <th className="py-3 px-2 sm:px-4 text-[10px] sm:text-xs font-semibold text-slate-500 uppercase whitespace-nowrap">Responsável</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {data.actionPlans.map((plan) => (
                <tr key={plan.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-2 sm:px-4 align-top">
                    <PriorityBadge priority={plan.priority} />
                    </td>
                    <td className="py-3 px-2 sm:px-4 align-top text-xs sm:text-sm font-medium text-slate-700">
                    {plan.issue}
                    </td>
                    <td className="py-3 px-2 sm:px-4 align-top text-xs sm:text-sm text-slate-600">
                    {plan.action}
                    </td>
                    <td className="py-3 px-2 sm:px-4 align-top text-xs sm:text-sm text-slate-500">
                    {plan.owner || '-'}
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export const ActionPlanSection = React.memo(ActionPlanSectionBase);
