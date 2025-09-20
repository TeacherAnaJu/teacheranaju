import React from 'react';
import { Heart, Instagram, MessageCircle, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-brand-accent">
              Teacher Ana Ju
            </div>
            <p className="text-gray-300 leading-relaxed">
              Transformando vidas através do ensino de inglês com paixão, 
              dedicação e metodologia personalizada.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-accent">
              Links Rápidos
            </h3>
            <div className="flex flex-col space-y-2">
              {['Sobre Mim', 'Metodologia', 'Cursos', 'Depoimentos', 'Contato'].map((link) => (
                <button
                  key={link}
                  className="text-gray-300 hover:text-brand-accent transition-colors duration-300 text-left"
                  onClick={() => {
                    const element = document.getElementById(link.toLowerCase().replace(' ', ''));
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-accent">
              Contato
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MessageCircle size={18} className="text-brand-accent" />
                <span className="text-gray-300">WhatsApp: (11) 99999-9999</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-accent" />
                <span className="text-gray-300">ana.ju@email.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Instagram size={18} className="text-brand-accent" />
                <span className="text-gray-300">@teacher.anaju</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Teacher Ana Ju. Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Feito com</span>
              <Heart size={16} className="text-red-400 fill-current" />
              <span>para transformar vidas</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

