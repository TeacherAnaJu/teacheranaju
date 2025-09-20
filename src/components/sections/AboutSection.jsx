import React from 'react';
import { Heart, Award, Globe, Users } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-brand-background to-brand-secondary/20 rounded-2xl p-8 hover-lift smooth-transition">
                <div className="w-full h-full bg-gradient-to-br from-brand-primary to-brand-secondary rounded-xl flex items-center justify-center">
                  <div className="text-center text-white space-y-4">
                    <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                      <Heart size={60} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">Ana Ju</div>
                      <div className="text-lg opacity-90">Foto de perfil</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-brand-accent p-4 rounded-xl shadow-lg">
                <Award size={24} className="text-brand-dark" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-secondary p-4 rounded-xl shadow-lg">
                <Globe size={24} className="text-white" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-brand-primary/10 px-4 py-2 rounded-full text-brand-primary font-medium">
                <Users size={18} />
                <span>Sobre Mim</span>
              </div>
              
              <h2 className="text-section-title text-brand-dark">
                Olá! Eu sou a Teacher Ana Ju
              </h2>
            </div>

            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p className="text-lg">
                Minha jornada com o inglês começou há mais de 10 anos, quando descobri 
                que ensinar não é apenas transmitir conhecimento, mas <strong className="text-brand-primary">
                transformar vidas</strong> e abrir portas para um mundo de possibilidades.
              </p>
              
              <p>
                Formada em Letras com especialização em Língua Inglesa, acredito que 
                cada aluno é único e merece uma abordagem personalizada. Minha metodologia 
                combina técnicas modernas de ensino com muito <strong className="text-brand-primary">
                carinho, paciência e dedicação</strong>.
              </p>
              
              <p>
                Ao longo dos anos, tive o privilégio de acompanhar centenas de alunos 
                em suas jornadas, desde iniciantes que nunca haviam falado uma palavra 
                em inglês até profissionais que precisavam de fluência para avançar 
                em suas carreiras.
              </p>
              
              <p>
                O que me motiva todos os dias é ver o <strong className="text-brand-primary">
                brilho nos olhos</strong> dos meus alunos quando eles percebem que 
                conseguem se comunicar em inglês com confiança e naturalidade.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-brand-background/50 p-6 rounded-xl">
                <div className="text-2xl font-bold text-brand-primary mb-2">5+</div>
                <div className="text-sm text-gray-600">Anos dedicados ao ensino de inglês</div>
              </div>
              <div className="bg-brand-background/50 p-6 rounded-xl">
                <div className="text-2xl font-bold text-brand-primary mb-2">200+</div>
                <div className="text-sm text-gray-600">Alunos transformados</div>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-gradient-to-r from-brand-primary to-brand-secondary p-6 rounded-xl text-white">
              <h3 className="text-xl font-semibold mb-3">Minha Missão</h3>
              <p className="leading-relaxed">
                Tornar o aprendizado de inglês uma experiência leve, prazerosa e 
                transformadora, ajudando cada aluno a descobrir sua própria voz 
                no idioma e conquistar seus sonhos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

