import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, AlertCircle, ArrowRight, Unlock, FileVideo } from 'lucide-react';
import Button from './Button';
import { validateUsername } from '../services/reelAnalyzerApi';

interface InputBoxProps {
  onAnalyzeStart?: (username: string) => void;
}

const InputBox: React.FC<InputBoxProps> = ({ onAnalyzeStart }) => {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    // Basic cleanup
    const cleanUsername = username.trim().replace('@', '');

    if (!cleanUsername) {
      setError("Por favor, insira um nome de usuário.");
      return;
    }

    setLoading(true);
    
    // Simulate API validation delay
    setTimeout(() => {
      const isValid = validateUsername(cleanUsername);
      if (isValid) {
        if (onAnalyzeStart) {
          onAnalyzeStart(cleanUsername);
        }
      } else {
        setError("Usuário inválido.");
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="w-full max-w-lg mx-auto relative z-10"
    >
      <motion.div 
        animate={{
          borderColor: isFocused ? "rgba(106, 75, 255, 0.5)" : "rgba(255, 255, 255, 0.1)",
          boxShadow: isFocused ? "0 0 40px -10px rgba(106, 75, 255, 0.4)" : "0 0 20px -10px rgba(0,0,0,0.5)",
          scale: isFocused ? 1.01 : 1
        }}
        transition={{ duration: 0.3 }}
        className="bg-brand-dark border rounded-[20px] p-2 md:p-3 relative overflow-hidden"
      >
        
        {/* Animated Background Gradient on Focus */}
        <motion.div 
          animate={{ 
            opacity: isFocused ? 0.15 : 0,
            background: isFocused 
              ? "linear-gradient(90deg, rgba(106,75,255,0) 0%, rgba(106,75,255,0.5) 50%, rgba(106,75,255,0) 100%)"
              : "linear-gradient(90deg, rgba(106,75,255,0) 0%, rgba(106,75,255,0) 50%, rgba(106,75,255,0) 100%)"
          }}
          className="absolute inset-0 pointer-events-none"
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 relative z-10">
          <div className="relative">
            <motion.div 
              animate={{ 
                color: isFocused ? "#6A4BFF" : "rgba(255, 255, 255, 0.3)",
                scale: isFocused ? 1.1 : 1
              }}
              className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-300"
            >
              <Instagram className="h-5 w-5" />
            </motion.div>
            <input
              type="text"
              value={username}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onChange={(e) => {
                setUsername(e.target.value);
                setError(null);
              }}
              placeholder="@seuusuario"
              className="w-full bg-black/40 text-white placeholder-white/30 border border-white/5 rounded-[14px] py-4 pl-12 pr-4 focus:outline-none focus:bg-black/60 transition-all text-lg font-medium"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end gap-4 px-1">
            <Button 
              type="submit" 
              isLoading={loading} 
              className="w-full min-w-[160px]"
            >
              <span className="flex items-center gap-2">
                Analisar Perfil <ArrowRight className="w-4 h-4" />
              </span>
            </Button>
          </div>
        </form>
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 text-red-400 text-sm mt-3"
        >
          <AlertCircle className="w-4 h-4" />
          {error}
        </motion.div>
      )}

      {/* Footer Notes / Warnings */}
      <div className="mt-6 flex flex-col items-center gap-2 text-center">
        
        <p className="text-xs text-amber-300/80 flex items-center justify-center gap-1.5 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/10">
          <Unlock className="w-3 h-3" />
          Importante: O perfil deve ser <strong>PÚBLICO</strong> para a análise funcionar.
        </p>

        <p className="text-xs text-white/30 flex items-center justify-center gap-1.5">
          <FileVideo className="w-3 h-3 text-brand-purple" />
          Analisaremos de <strong>6 a 10 vídeos</strong> mais recentes.
        </p>
      </div>
    </motion.div>
  );
};

export default InputBox;