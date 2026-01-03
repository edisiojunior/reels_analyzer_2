import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from './ProgressBar';
import Steps from './Steps';
import { Sparkles, Zap, BrainCircuit, TrendingUp, Lock, Hourglass } from 'lucide-react';

interface ProcessingScreenProps {
  onComplete?: () => void;
  isFinished?: boolean;
}

const tips = [
  {
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    title: "A Regra dos 3 Segundos",
    text: "Você sabia que 65% das pessoas decidem pular um vídeo nos primeiros 3 segundos? Estamos analisando seus inícios frame a frame para garantir que você prenda a atenção instantaneamente."
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-purple-400" />,
    title: "Decodificando o Algoritmo",
    text: "O Instagram prioriza 'Tempo de Tela'. Se conseguirmos aumentar sua retenção média em apenas 15%, o alcance do seu perfil pode triplicar. Seus dados contêm esse segredo."
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-emerald-400" />,
    title: "O Poder dos Padrões",
    text: "Vídeos virais não são sorte, são ciência. Estamos identificando quais cores, cortes e ritmos fazem sua audiência assistir até o final repetidamente."
  },
  {
    icon: <Lock className="w-6 h-6 text-pink-400" />,
    title: "Seu Plano Personalizado",
    text: "Não vamos apenas te dar números. Estamos montando um roteiro exato de 7 dias para você replicar seus maiores sucessos sem ter que adivinhar o que postar."
  },
  {
    icon: <Hourglass className="w-6 h-6 text-blue-400" />,
    title: "Análise Profunda em Andamento",
    text: "Estamos cruzando seus dados com milhares de pontos de referência. A qualidade exige tempo, mas o resultado vai mudar o jogo do seu perfil."
  }
];

const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ onComplete, isFinished = false }) => {
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  // Tip Rotation Logic - Synced with Steps
  useEffect(() => {
    // Whenever the step changes, we advance the tip to keep context fresh.
    // We also set an interval so that if a step takes too long, the tip rotates anyway to maintain engagement.
    
    // 1. Rotate immediately on step change (unless it's the very first render)
    if (progress > 0) {
        setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }

    // 2. Fallback rotation if a step takes longer than 7 seconds
    const tipInterval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }, 7000); 

    return () => clearInterval(tipInterval);
  }, [currentStepIndex]);

  // Progress Bar Logic
  useEffect(() => {
    let animationFrameId: number;
    let startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      
      if (isFinished) {
        setProgress(prev => {
          if (prev >= 100) return 100;
          return prev + (100 - prev) * 0.1 + 0.5;
        });
      } else {
        // Logarithmic decay towards 95% over ~5 minutes to match backend time
        const target = 95;
        const timeConstant = 60000; // Slower pace suited for 3-10 min waits
        const calculated = target * (1 - Math.exp(-elapsed / timeConstant));
        
        setProgress(calculated);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isFinished]);

  // Completion Handler
  useEffect(() => {
    if (progress >= 99.5 && isFinished && onComplete) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, isFinished, onComplete]);

  // Step Update Logic
  useEffect(() => {
    if (progress < 15) setCurrentStepIndex(0);
    else if (progress < 40) setCurrentStepIndex(1);
    else if (progress < 70) setCurrentStepIndex(2);
    else setCurrentStepIndex(3);
  }, [progress]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/10 rounded-full blur-[150px] animate-pulse duration-[4s]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl relative z-10 flex flex-col items-center"
      >
        
        {/* Header Badge */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-sm font-medium">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="tracking-wide uppercase text-xs font-bold">Inteligência Artificial Trabalhando</span>
          </div>
        </motion.div>

        {/* Dynamic Tip Carousel - MAIN FOCUS */}
        <div className="h-48 md:h-40 w-full mb-8 relative flex items-center justify-center">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentTipIndex}
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 flex flex-col items-center text-center px-4"
                >
                    <div className="mb-4 p-3 bg-white/5 rounded-full border border-white/10 shadow-[0_0_15px_-5px_rgba(255,255,255,0.1)]">
                        {tips[currentTipIndex].icon}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        {tips[currentTipIndex].title}
                    </h3>
                    <p className="text-white/60 text-base md:text-lg max-w-xl leading-relaxed">
                        {tips[currentTipIndex].text}
                    </p>
                </motion.div>
            </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-xl mb-12 px-4">
          <div className="flex justify-between text-xs text-white/30 mb-2 font-mono uppercase tracking-widest">
            <span>Extraindo Dados</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <ProgressBar progress={progress} />
          <p className="text-center text-white/20 text-xs mt-3">
            Isso pode levar de 3 a 7 minutos. Por favor, não feche a aba.
          </p>
        </div>

        {/* Technical Steps (Smaller/Secondary) */}
        <div className="scale-90 opacity-80 hover:opacity-100 transition-opacity duration-300">
            <Steps currentStepIndex={currentStepIndex} />
        </div>

      </motion.div>
    </div>
  );
};

export default ProcessingScreen;