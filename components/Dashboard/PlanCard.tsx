import React from 'react';
import { CalendarDays, PlayCircle } from 'lucide-react';

interface PlanDay {
  day: number;
  title: string;
  hook: string;
  cta: string;
  structure: string[];
}

interface PlanCardProps {
  plan: PlanDay;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan }) => {
  return (
    <div className="flex flex-col h-full bg-brand-dark/40 border border-white/10 rounded-[20px] overflow-hidden group hover:border-brand-purple/30 transition-colors duration-300">
      <div className="px-6 py-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-4 h-4 text-brand-purple" />
          <span className="font-bold text-white">Dia {plan.day}</span>
        </div>
        <span className="text-xs font-medium text-white/50 uppercase tracking-wider">{plan.title}</span>
      </div>
      
      <div className="p-6 flex flex-col gap-6 flex-grow">
        <div>
          <span className="text-xs text-white/40 uppercase tracking-wider font-semibold block mb-2">Gancho (Hook)</span>
          <div className="p-3 bg-black/40 rounded-lg border border-white/10 text-white/90 text-sm italic">
            "{plan.hook}"
          </div>
        </div>

        <div>
          <span className="text-xs text-white/40 uppercase tracking-wider font-semibold block mb-2">Estrutura</span>
          <ul className="space-y-2">
            {plan.structure.map((step, idx) => (
              <li key={idx} className="text-sm text-white/60 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-brand-purple shrink-0" />
                {step}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-4 border-t border-white/5">
          <span className="text-xs text-white/40 uppercase tracking-wider font-semibold block mb-1">Call to Action</span>
          <p className="text-brand-purple font-medium text-sm flex items-center gap-2">
            <PlayCircle className="w-3.5 h-3.5" />
            {plan.cta}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlanCard;
