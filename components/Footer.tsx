import React from 'react';
import { BarChart3, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-black pt-20 pb-10 px-6 mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center">
                <BarChart3 className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl">Reel Analyzer</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Transforme visualizações em seguidores leais com análises profundas baseadas em dados.
            </p>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Produto</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><a href="#" className="hover:text-brand-purple transition-colors">Recursos</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Preços</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Estudos de caso</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Atualizações</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Empresa</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><a href="#" className="hover:text-brand-purple transition-colors">Sobre nós</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Legal</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><a href="#" className="hover:text-brand-purple transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Termos</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-white/30 text-xs text-center md:text-left mb-4 md:mb-0">
            © 2025 Reel Analyzer. Todos os direitos reservados.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;