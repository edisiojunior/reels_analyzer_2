import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  statusLabel?: string;
  highlight?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  label, 
  value, 
  trend, 
  statusLabel, 
  highlight = false 
}) => {
  const getTrendIcon = () => {
    if (trend === 'up') return <ArrowUpRight className="w-4 h-4 text-emerald-400" />;
    if (trend === 'down') return <ArrowDownRight className="w-4 h-4 text-red-400" />;
    return <Minus className="w-4 h-4 text-white/40" />;
  };

  const getStatusColor = () => {
    if (trend === 'up') return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    if (trend === 'down') return "text-red-400 bg-red-400/10 border-red-400/20";
    return "text-white/60 bg-white/5 border-white/10";
  };

  return (
    <div className={`p-6 rounded-[20px] border ${highlight ? 'bg-brand-dark/80 border-brand-purple/30 shadow-[0_0_30px_-10px_rgba(106,75,255,0.15)]' : 'bg-brand-dark/40 border-white/10'}`}>
      <p className="text-sm text-white/40 font-medium mb-3 uppercase tracking-wider">{label}</p>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-bold text-white">{value}</h3>
        {statusLabel && (
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor()}`}>
            {getTrendIcon()}
            <span>{statusLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
