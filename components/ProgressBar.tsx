import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden relative">
      <motion.div
        className="h-full bg-brand-purple rounded-full relative z-10"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ ease: "linear", duration: 0.5 }}
      >
        {/* Glow effect at the tip of the progress bar */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-full bg-white/50 blur-[2px] rounded-full" />
      </motion.div>
      
      {/* Background Glow */}
      <motion.div 
        className="absolute top-0 left-0 bottom-0 bg-brand-purple/30 blur-md"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ ease: "linear", duration: 0.5 }}
      />
    </div>
  );
};

export default ProgressBar;