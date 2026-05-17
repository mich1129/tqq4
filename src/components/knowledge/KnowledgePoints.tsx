import React from 'react';
import { KnowledgePoint } from '../../data/projectsData';

interface KnowledgePointsProps {
  points: KnowledgePoint[];
}

export const KnowledgePoints: React.FC<KnowledgePointsProps> = ({ points }) => {
  return (
    <div className="space-y-4">
      {points.map((point, index) => (
        <div 
          key={index}
          className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
        >
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4">
            <div className="flex items-center gap-2 text-white">
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                {index + 1}
              </span>
              <h4 className="font-semibold">{point.title}</h4>
            </div>
          </div>
          <div className="p-4">
            <p className="text-slate-600 mb-3">{point.content}</p>
            {point.code && (
              <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-slate-200 font-mono whitespace-pre-wrap">
                  {point.code}
                </pre>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
