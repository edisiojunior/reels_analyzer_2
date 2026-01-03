
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Share2, RefreshCw, Flame, Zap, Repeat, X, AlertCircle, Check, Link } from 'lucide-react';
import Button from './Button';
import MetricCard from './Dashboard/MetricCard';
import VideoTable from './Dashboard/VideoTable';
import PatternCard from './Dashboard/PatternCard';
import ChartsSection from './Dashboard/ChartsSection';
import { ReportData, VideoItem } from '../types/report';
import { generatePDF } from '../services/pdfGenerator';

interface ReportDashboardProps {
  report: ReportData;
  onNewAnalysis?: () => void;
}

const ReportDashboard: React.FC<ReportDashboardProps> = ({ report, onNewAnalysis }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 100));
      await generatePDF('report-dashboard-content');
    } catch (error) {
      console.error("Failed to export PDF", error);
      alert("Não foi possível gerar o PDF. Tente novamente.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = () => {
    // Generate unique link structure using hash
    // In a real scenario, this ID would be used to fetch the report from a database
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}#/share/${report.id}`;

    navigator.clipboard.writeText(shareUrl).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const kpiStatusMap = {
    above: { 
      displayValue: "Excelente", 
      label: "Acima da média", 
      trend: 'up' as const 
    },
    average: { 
      displayValue: "Estável", 
      label: "Dentro da média", 
      trend: 'neutral' as const 
    },
    below: { 
      displayValue: "Atenção", 
      label: "Abaixo da média", 
      trend: 'down' as const 
    }
  };

  const kpiStatus = kpiStatusMap[report.kpis.status];

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <motion.div 
        id="report-dashboard-content"
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto space-y-12 bg-brand-black"
      >
        
        {/* Header Section */}
        <motion.div variants={item} className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl md:text-5xl font-bold text-white">Relatório de Performance</h1>
              <span className="text-[10px] font-mono bg-white/10 border border-white/10 px-2 py-0.5 rounded text-white/40" title="ID do Relatório">
                #{report.id?.substring(0, 8)}
              </span>
            </div>
            <p className="text-white/60 text-lg">Análise profunda dos seus padrões de viralização.</p>
          </div>
          
          <div className="flex gap-3" data-html2canvas-ignore="true">
            <Button 
              variant="secondary" 
              className={`!px-4 transition-all duration-300 ${isCopied ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : ''}`}
              onClick={handleShare}
            >
              {isCopied ? (
                <><Check className="w-4 h-4 mr-2" /> Link Copiado!</>
              ) : (
                <><Link className="w-4 h-4 mr-2" /> Compartilhar</>
              )}
            </Button>
            <Button 
              variant="primary" 
              className="!px-4" 
              onClick={handleExportPDF}
              isLoading={isExporting}
            >
              {isExporting ? 'Gerando...' : <><Download className="w-4 h-4 mr-2" /> PDF</>}
            </Button>
          </div>
        </motion.div>

        {/* KPIs Grid */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard 
            label="Vídeos Analisados" 
            value={report.kpis.videosAnalyzed} 
          />
          <MetricCard 
            label="Média de Views" 
            value={report.kpis.avgViews.toLocaleString()} 
            highlight
          />
          <MetricCard 
            label="Engajamento Médio" 
            value={`${report.kpis.avgEngagement}%`} 
          />
          <MetricCard 
            label="Status do Perfil" 
            value={kpiStatus.displayValue}
            trend={kpiStatus.trend}
            statusLabel={kpiStatus.label}
          />
        </motion.div>

        {/* MOVED: Detailed Ranking Table (Now between Initial Data and Anatomy) */}
        <motion.div variants={item}>
          <VideoTable 
            videos={report.videos} 
            onShowViralDetails={setSelectedVideo}
          />
        </motion.div>

        {/* SECTION: O QUE É UM VIDEO VIRAL */}
        <motion.div variants={item} className="bg-gradient-to-br from-brand-purple/20 to-brand-dark/40 border border-brand-purple/20 rounded-[20px] p-8 md:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">A Anatomia de um Viral</h2>
            <p className="text-white/60 max-w-2xl mx-auto">Não é sorte, é estrutura. Identificamos os 3 pilares presentes nos seus melhores vídeos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-purple/20 flex items-center justify-center mb-4 text-brand-purple shadow-[0_0_20px_-5px_rgba(106,75,255,0.4)]">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-white text-lg mb-2">Retenção Imediata</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Os primeiros 3 segundos (Hook) quebram o padrão de rolagem. Se o usuário para, o algoritmo entende como relevante.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-4 text-pink-500 shadow-[0_0_20px_-5px_rgba(236,72,153,0.4)]">
                <Flame className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-white text-lg mb-2">Gatilho Emocional</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Seja curiosidade, humor ou identificação. O sentimento é o que gera o compartilhamento (share), o sinal mais forte de viralidade hoje.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-500 shadow-[0_0_20px_-5px_rgba(16,185,129,0.4)]">
                <Repeat className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-white text-lg mb-2">Loop de Valor</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                O vídeo entrega o que promete no título de forma rápida, fazendo o usuário assistir até o final ou assistir novamente (Replay).
              </p>
            </div>
          </div>
        </motion.div>

        {/* Combined Charts Section */}
        <motion.div variants={item}>
            <ChartsSection 
              videos={report.videos} 
              kpis={report.kpis} 
            />
        </motion.div>

        {/* Playful Hooks Section */}
        <motion.div variants={item} className="space-y-6">
           <div className="flex items-center gap-3">
             <div className="h-px bg-white/10 flex-grow"></div>
             <h2 className="text-2xl font-bold text-white text-center">Hooks Vencedores</h2>
             <div className="h-px bg-white/10 flex-grow"></div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {report.hooks.topHooks.map((hook, idx) => {
                const colors = [
                  "bg-yellow-100 text-yellow-900 rotate-1",
                  "bg-blue-100 text-blue-900 -rotate-1",
                  "bg-green-100 text-green-900 rotate-1",
                  "bg-purple-100 text-purple-900 -rotate-1"
                ];
                const style = colors[idx % colors.length];

                return (
                  <div key={idx} className={`p-6 rounded-xl shadow-lg transform transition-transform hover:scale-105 hover:z-10 relative group ${style}`}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-2 w-20 h-4 bg-white/30 blur-sm rounded-full"></div>
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-60 mb-2 block">{hook.type}</span>
                    <p className="font-bold text-lg leading-tight mb-2">"{hook.text}"</p>
                    <div className="mt-4 pt-3 border-t border-black/10 flex items-center gap-1 text-xs font-medium opacity-70">
                       <Zap className="w-3 h-3" />
                       Alta Conversão
                    </div>
                  </div>
                )
              })}
           </div>
        </motion.div>

        {/* Patterns Grid */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PatternCard type="working" items={report.patterns.hooks.slice(0, 5)} />
          <PatternCard type="tldr" items={report.tldr} />
        </motion.div>
        
        {/* Footer Actions */}
        <motion.div variants={item} className="flex justify-center pt-10" data-html2canvas-ignore="true">
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
                <Button onClick={onNewAnalysis} fullWidth variant="primary">
                <RefreshCw className="w-4 h-4 mr-2" /> Analisar outro perfil
                </Button>
            </div>
        </motion.div>

      </motion.div>

      {/* --- VIRAL DETAILS MODAL --- */}
      <AnimatePresence>
        {selectedVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             {/* Backdrop */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setSelectedVideo(null)}
               className="absolute inset-0 bg-black/80 backdrop-blur-sm"
             />
             
             {/* Modal Content */}
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative bg-brand-dark border border-brand-purple/30 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden"
             >
                {/* Decoration */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple via-pink-500 to-brand-purple" />
                <div className="absolute top-0 right-0 p-4">
                  <button 
                    onClick={() => setSelectedVideo(null)}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple shadow-[0_0_20px_-5px_rgba(106,75,255,0.4)]">
                       <Flame className="w-6 h-6 fill-current animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white leading-none">Raio-X do Viral</h3>
                      <p className="text-white/40 text-sm mt-1">{selectedVideo.views.toLocaleString()} views</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Hook Section */}
                    <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                       <div className="flex items-center gap-2 mb-2 text-brand-purple text-xs font-bold uppercase tracking-wider">
                          <Zap className="w-4 h-4" />
                          O Gancho (0-3s)
                       </div>
                       <p className="text-white text-lg font-medium leading-relaxed">
                          "{selectedVideo.hookAI || 'Não identificado'}"
                       </p>
                    </div>

                    {/* Insight Section */}
                    <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                       <div className="flex items-center gap-2 mb-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                          <AlertCircle className="w-4 h-4" />
                          Por que funcionou?
                       </div>
                       <p className="text-white/80 text-sm leading-relaxed">
                          {selectedVideo.insight || 'A combinação de áudio em alta com uma legenda dinâmica gerou retenção acima da média.'}
                       </p>
                    </div>

                    {/* Meta Data */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-black/20 rounded-lg">
                           <span className="text-xs text-white/40 block mb-1">Tema</span>
                           <span className="text-white font-medium text-sm">{selectedVideo.tema || 'Geral'}</span>
                        </div>
                        <div className="p-3 bg-black/20 rounded-lg">
                           <span className="text-xs text-white/40 block mb-1">CTA Sugerido</span>
                           <span className="text-white font-medium text-sm">{selectedVideo.ctaAI || 'Seguir para mais'}</span>
                        </div>
                    </div>

                    <div className="pt-2">
                       <a 
                         href={selectedVideo.url} 
                         target="_blank" 
                         rel="noreferrer"
                         className="block w-full py-3 text-center bg-brand-purple hover:bg-brand-purpleHover text-white rounded-xl font-medium transition-colors"
                       >
                         Assistir vídeo original
                       </a>
                    </div>
                  </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReportDashboard;
