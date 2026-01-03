import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from './Button';
import { BarChart3 } from 'lucide-react';

interface HeaderProps {
  onNewAnalysis?: () => void;
  showNav?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onNewAnalysis, showNav = true }) => {
  const { scrollY } = useScroll();

  // Smooth interpolation for header styles
  // Maps scroll position 0px -> 50px to specific style values
  const headerBackground = useTransform(
    scrollY,
    [0, 50],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.7)']
  );

  const headerBackdrop = useTransform(
    scrollY,
    [0, 50],
    ['blur(0px)', 'blur(12px)']
  );

  const headerBorder = useTransform(
    scrollY,
    [0, 50],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.08)']
  );

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 transition-colors"
      style={{ 
        backgroundColor: headerBackground,
        backdropFilter: headerBackdrop,
        borderBottomWidth: '1px',
        borderBottomColor: headerBorder
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={onNewAnalysis}
        >
          <div className="w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center shadow-[0_0_15px_-3px_rgba(106,75,255,0.6)]">
            <BarChart3 className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">Reel Analyzer</span>
        </div>

        {/* Desktop Nav */}
        {showNav && (
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm text-white/60 hover:text-white transition-colors">Como funciona</a>
            <a href="#privacy" className="text-sm text-white/60 hover:text-white transition-colors">Privacidade</a>
          </nav>
        )}

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Button 
            className="!py-2 !px-4 text-sm !rounded-lg shadow-none"
            onClick={onNewAnalysis}
          >
            Nova análise
          </Button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;