import React from 'react';
import { DashboardSectionData } from '../types';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

interface FeedbackSectionProps {
  data: DashboardSectionData;
}

const FeedbackSectionBase: React.FC<FeedbackSectionProps> = ({ data }) => {
  if (data.positives.length === 0 && data.negatives.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
      {/* Positives */}
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-green-100">
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="bg-green-100 p-2 rounded-lg text-green-700">
                <ThumbsUp size={24} />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">Destaques Positivos</h3>
        </div>
        <div className="space-y-4">
            {data.positives.map((item, idx) => (
                <div key={idx} className="relative pl-6 sm:pl-8 border-l-2 border-green-200 pb-2">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
                    <h4 className="font-semibold text-slate-800 text-xs sm:text-sm mb-1">{item.rank}. {item.title}</h4>
                    <p className="text-slate-600 text-xs sm:text-sm italic">"{item.description}"</p>
                </div>
            ))}
        </div>
      </div>

      {/* Negatives */}
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-red-100">
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="bg-red-100 p-2 rounded-lg text-red-700">
                <ThumbsDown size={24} />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">Principais Ofensores</h3>
        </div>
        <div className="space-y-4">
            {data.negatives.map((item, idx) => (
                <div key={idx} className="relative pl-6 sm:pl-8 border-l-2 border-red-200 pb-2">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-red-500 border-2 border-white"></div>
                    <h4 className="font-semibold text-slate-800 text-xs sm:text-sm mb-1">{item.rank}. {item.title}</h4>
                    <p className="text-slate-600 text-xs sm:text-sm italic">"{item.description}"</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export const FeedbackSection = React.memo(FeedbackSectionBase);
