import React, { useState } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ProcessingScreen from './components/ProcessingScreen';
import ReportDashboard from './components/ReportDashboard';
import { AnimatePresence, motion } from 'framer-motion';
import { analyzeProfile } from './services/reelAnalyzerApi';
import { ReportData } from './types/report';
import { XCircle } from 'lucide-react';

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // State
  const [currentUsername, setCurrentUsername] = useState<string>('');
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isAnalysisFinished, setIsAnalysisFinished] = useState(false);

  const handleAnalyzeStart = (username: string) => {
    setCurrentUsername(username);
    setErrorMessage(null);
    setReportData(null);
    setIsAnalysisFinished(false);
    
    navigate('/processing');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Start background analysis - always pass false for audio since feature is removed from UI
    handleAnalyzeProfile(username, false);
  };

  const handleAnalyzeProfile = async (username: string, includeAudio: boolean) => {
    try {
      const report = await analyzeProfile(username, includeAudio);
      setReportData(report);
      setIsAnalysisFinished(true); // Signal completion to the UI
    } catch (e: any) {
      console.error("Analysis failed:", e);
      let msg = "Ocorreu um erro ao processar a análise.";
      
      const errString = e.toString().toLowerCase();
      const errMessage = (e.message || "").toLowerCase();

      if (errMessage.includes("time") && errMessage.includes("out") || e.name === 'AbortError') {
          msg = "Tempo limite excedido. A API demorou muito para responder.";
      } else if (errMessage.includes("fetch") || errMessage.includes("network") || errMessage.includes("connection")) {
          msg = "Erro de conexão. Verifique sua internet.";
      } else if (errMessage.includes("500")) {
          msg = "Erro interno no servidor (500). Tente novamente.";
      } else if (errMessage.includes("404")) {
          msg = "Serviço indisponível (404).";
      } else {
          msg = `Erro na análise: ${e.message || "Falha desconhecida"}`;
      }

      setErrorMessage(msg);
      // Signal finish so the loading screen can exit
      setIsAnalysisFinished(true);
    }
  };

  const handleProcessingComplete = () => {
    if (errorMessage) {
      navigate('/');
    } else if (reportData) {
      navigate('/report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setErrorMessage("Erro desconhecido. Tente novamente.");
      navigate('/');
    }
  };

  const handleReset = () => {
    setReportData(null);
    setCurrentUsername('');
    setErrorMessage(null);
    setIsAnalysisFinished(false);
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isReportView = location.pathname === '/report';

  return (
    <div className="min-h-screen bg-brand-black text-white selection:bg-brand-purple selection:text-white flex flex-col font-sans">
      <Header onNewAnalysis={handleReset} showNav={!isReportView} />
      
      {/* Error Toast */}
      <AnimatePresence>
        {errorMessage && location.pathname === '/' && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-6">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="bg-red-500/10 border border-red-500/20 text-red-100 px-4 py-3 rounded-xl flex items-start gap-3 backdrop-blur-md shadow-2xl shadow-red-900/10"
            >
              <XCircle className="w-5 h-5 shrink-0 text-red-400 mt-0.5" />
              <div className="flex-1 text-sm font-medium leading-tight pt-0.5">
                {errorMessage}
              </div>
              <button 
                onClick={() => setErrorMessage(null)} 
                className="text-red-400 hover:text-white transition-colors"
              >
                <span className="sr-only">Fechar</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <main className="flex-grow flex flex-col relative">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            
            <Route path="/" element={
              <motion.div
                key="landing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Hero onAnalyzeStart={handleAnalyzeStart} />
                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
                <FAQ />
              </motion.div>
            } />

            <Route path="/processing" element={
              <motion.div
                key="processing"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="flex-grow flex flex-col justify-center"
              >
                <ProcessingScreen 
                  onComplete={handleProcessingComplete} 
                  isFinished={isAnalysisFinished}
                />
              </motion.div>
            } />

            <Route path="/report" element={
               reportData ? (
                <motion.div
                  key="report"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <ReportDashboard report={reportData} onNewAnalysis={handleReset} />
                </motion.div>
              ) : (
                <Navigate to="/" replace />
              )
            } />
            
            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </AnimatePresence>
      </main>

      {!isReportView && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;