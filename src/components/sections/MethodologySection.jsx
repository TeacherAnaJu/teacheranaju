import React from 'react';
import { User, MessageSquare, Target, Lightbulb, Heart, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card';

const MethodologySection = () => {
  const methodologyItems = [
    {
      icon: User,
      title: "Personalizada",
      description: "Cada aula é planejada especificamente para você, respeitando seu ritmo, objetivos e estilo de aprendizagem único.",
      color: "text-brand-primary"
    },
    {
      icon: MessageSquare,
      title: "Comunicativa",
      description: "Foco na comunicação real desde o primeiro dia. Você aprende inglês falando inglês, de forma natural e contextualizada.",
      color: "text-brand-secondary"
    },
    {
      icon: Target,
      title: "Orientada a Objetivos",
      description: "Definimos metas claras e alcançáveis, celebrando cada conquista no seu caminho para a fluência.",
      color: "text-brand-accent"
    },
    {
      icon: Lightbulb,
      title: "Inovadora",
      description: "Uso de tecnologia, recursos multimídia e técnicas modernas para tornar o aprendizado dinâmico e eficaz.",
      color: "text-brand-primary"
    },
    {
      icon: Heart,
      title: "Humanizada",
      description: "Ambiente acolhedor e encorajador onde você se sente seguro para errar, aprender e crescer sem julgamentos.",
      color: "text-brand-secondary"
    },
    {
      icon: Zap,
      title: "Eficiente",
      description: "Metodologia comprovada que acelera seu progresso, otimizando o tempo de estudo e maximizando os resultados.",
      color: "text-brand-accent"
    }
  ];

  return (
    <section id="methodology" className="py-20 bg-brand-background/30 paper-texture">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-secondary/10 px-4 py-2 rounded-full text-brand-secondary font-medium">
            <Lightbulb size={18} />
            <span>Metodologia</span>
          </div>
          
          <h2 className="text-section-title text-brand-dark">
            Uma Abordagem Diferenciada
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Minha metodologia combina o melhor das técnicas modernas de ensino 
            com uma abordagem humana e personalizada, criando um ambiente ideal 
            para seu desenvolvimento no inglês.
          </p>
        </div>

        {/* Methodology Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {methodologyItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Card key={index} className="hover-lift smooth-transition border-0 shadow-lg">
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-white to-gray-50 flex items-center justify-center shadow-md`}>
                    <IconComponent size={32} className={item.color} />
                  </div>
                  <CardTitle className="text-brand-dark">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-gray-600 leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Process Flow */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-brand-dark text-center mb-8">
            Como Funciona o Processo
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Diagnóstico",
                description: "Avaliamos seu nível atual e identificamos suas necessidades específicas."
              },
              {
                step: "02", 
                title: "Planejamento",
                description: "Criamos um plano de estudos personalizado com metas claras e alcançáveis."
              },
              {
                step: "03",
                title: "Desenvolvimento",
                description: "Aulas dinâmicas focadas na prática e comunicação real em situações cotidianas."
              },
              {
                step: "04",
                title: "Evolução",
                description: "Acompanhamento contínuo do progresso com feedback constante e ajustes necessários."
              }
            ].map((process, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-primary to-brand-secondary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {process.step}
                </div>
                <h4 className="text-lg font-semibold text-brand-dark">{process.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{process.description}</p>
                
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-8 h-0.5 bg-gradient-to-r from-brand-primary to-brand-secondary transform translate-x-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;

