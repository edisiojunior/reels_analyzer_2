import React from 'react';
import { motion } from 'framer-motion';
import { Check, Circle, Loader2 } from 'lucide-react';

interface StepsProps {
  currentStepIndex: number;
}

const steps = [
  "Reels coletados com sucesso!",
  "Identificando padrões de engajamento",
  "Extraindo hooks e CTAs",
  "Montando seu plano de 7 dias"
];

const Steps: React.FC<StepsProps> = ({ currentStepIndex }) => {
  return (
    <div className="flex flex-col gap-5 w-full max-w-md mx-auto mt-10">
      {steps.map((step, index) => {
        const isCompleted = index < currentStepIndex;
        const isCurrent = index === currentStepIndex;
        
        return (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center gap-4 transition-colors duration-300 ${isCurrent || isCompleted ? 'text-white' : 'text-white/30'}`}
          >
            <div className="relative flex items-center justify-center w-8 h-8">
              {isCompleted ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-8 h-8 bg-brand-purple rounded-full flex items-center justify-center shadow-[0_0_15px_-3px_rgba(106,75,255,0.6)]"
                >
                  <Check className="w-5 h-5 text-white" />
                </motion.div>
              ) : isCurrent ? (
                <div className="w-8 h-8 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" />
              ) : (
                <div className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
                  <Circle className="w-4 h-4 text-white/10" />
                </div>
              )}
            </div>
            
            <span className={`text-lg font-medium ${isCurrent ? 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]' : ''}`}>
              {step}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default Steps;