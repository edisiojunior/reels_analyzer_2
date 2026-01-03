import React from 'react';
import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';

interface PatternCardProps {
  type: 'working' | 'hurting' | 'tldr';
  items: string[];
}

const PatternCard: React.FC<PatternCardProps> = ({ type, items }) => {
  const styles = {
    working: {
      border: "border-emerald-500/20",
      bg: "bg-emerald-950/10",
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
      title: "Padrões que Funcionam",
      titleColor: "text-emerald-400"
    },
    hurting: {
      border: "border-red-500/20",
      bg: "bg-red-950/10",
      icon: <XCircle className="w-5 h-5 text-red-500 shrink-0" />,
      title: "Padrões que Prejudicam",
      titleColor: "text-red-400"
    },
    tldr: {
      border: "border-brand-purple/20",
      bg: "bg-brand-purple/5",
      icon: <Lightbulb className="w-5 h-5 text-brand-purple shrink-0" />,
      title: "Resumo Estratégico (TL;DR)",
      titleColor: "text-brand-purple"
    }
  };

  const currentStyle = styles[type];

  return (
    <div className={`h-full p-6 rounded-[20px] border ${currentStyle.border} ${currentStyle.bg}`}>
      <div className="flex items-center gap-2 mb-6">
        {currentStyle.icon}
        <h3 className={`font-bold text-lg ${currentStyle.titleColor}`}>{currentStyle.title}</h3>
      </div>
      
      <ul className="space-y-4">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${currentStyle.titleColor.replace('text', 'bg')}`} />
            <span className="text-white/80 text-sm leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PatternCard;
