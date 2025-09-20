import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-background via-white to-brand-background/50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-secondary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-accent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-brand-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-brand-accent/20 px-4 py-2 rounded-full text-brand-dark font-medium">
                <Sparkles size={18} className="text-brand-primary" />
                <span>Professora de Inglês Especializada</span>
              </div>
              
              <h1 className="text-hero gradient-text leading-tight">
                Learn English with Teacher Ana Ju
                <span className="inline-block ml-2 text-brand-accent">✨</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                Transforme sua relação com o inglês através de uma metodologia 
                personalizada, leve e comunicativa. Desenvolva fluência com 
                confiança e naturalidade.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                variant="default" 
                size="lg"
                onClick={scrollToContact}
                className="group"
              >
                Agende sua aula experimental
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => {
                  const element = document.getElementById('about');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Conheça minha história
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-primary">5+</div>
                <div className="text-sm text-gray-600">Anos de experiência</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-primary">200+</div>
                <div className="text-sm text-gray-600">Alunos transformados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-primary">98%</div>
                <div className="text-sm text-gray-600">Satisfação</div>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 hover-lift smooth-transition">
              <div className="aspect-square bg-gradient-to-br from-brand-secondary to-brand-primary rounded-xl flex items-center justify-center">
                <div className="text-center text-white space-y-4">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                    <Sparkles size={40} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">Teacher Ana Ju</div>
                    <div className="text-lg opacity-90">Foto de perfil</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-brand-accent rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-brand-secondary rounded-full"></div>
            <div className="absolute top-1/2 -left-8 w-4 h-4 bg-brand-primary rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-brand-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-brand-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

