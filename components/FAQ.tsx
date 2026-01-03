import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '../types';

const faqData: FAQItem[] = [
  {
    question: "Como o Reel Analyzer funciona?",
    answer: "Nossa IA analisa metadados públicos do seu perfil, como engajamento, duração, uso de áudio e ganchos visuais. Cruzamos esses dados com tendências atuais para identificar o que faz seus vídeos performarem melhor."
  },
  {
    question: "Preciso fornecer minha senha do Instagram?",
    answer: "Não. O Reel Analyzer utiliza apenas dados públicos disponíveis no Instagram. Nós nunca pediremos suas credenciais de login ou acesso à sua conta privada."
  },
  {
    question: "Quanto tempo leva a análise?",
    answer: "A análise básica leva cerca de 30 segundos. Se você optar por incluir a transcrição de áudio e análise de sentimentos, o processo pode levar até 2 minutos, dependendo da quantidade de vídeos."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 relative z-10" id="how-it-works">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Dúvidas Frequentes</h2>
          <p className="text-white/60">Entenda como ajudamos você a crescer.</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/10 rounded-[14px] bg-brand-dark/50 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex items-center justify-between w-full p-6 text-left focus:outline-none group hover:bg-white/5 transition-colors"
              >
                <span className="text-lg font-medium text-white/90 group-hover:text-white">{item.question}</span>
                <span className={`p-2 rounded-full bg-white/5 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-white/60 leading-relaxed">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;