import React from 'react';
import { User, Users, Trophy, MessageCircle, Clock, Star, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';

const CoursesSection = () => {
  const courses = [
    {
      icon: User,
      title: "Aulas Particulares",
      description: "Atenção 100% personalizada com foco total nos seus objetivos específicos.",
      features: [
        "Horários flexíveis",
        "Conteúdo personalizado",
        "Progresso acelerado",
        "Atenção individual"
      ],
      duration: "50 min/aula",
      level: "Todos os níveis",
      highlight: "Mais Popular",
      color: "from-brand-primary to-brand-secondary"
    },
    {
      icon: Users,
      title: "Aulas em Grupo",
      description: "Aprenda com outros alunos em um ambiente colaborativo e dinâmico.",
      features: [
        "Interação social",
        "Custo reduzido",
        "Grupos pequenos (máx. 4)",
        "Níveis homogêneos"
      ],
      duration: "60 min/aula",
      level: "Básico ao Avançado",
      highlight: "Econômico",
      color: "from-brand-secondary to-brand-accent"
    },
    {
      icon: Trophy,
      title: "Preparatórios",
      description: "Preparação específica para exames internacionais e certificações.",
      features: [
        "TOEFL, IELTS, Cambridge",
        "Simulados regulares",
        "Estratégias de prova",
        "Material especializado"
      ],
      duration: "90 min/aula",
      level: "Intermediário+",
      highlight: "Especializado",
      color: "from-brand-accent to-brand-primary"
    },
    {
      icon: MessageCircle,
      title: "Conversação",
      description: "Desenvolva fluência e confiança através de conversas naturais e espontâneas.",
      features: [
        "Temas atuais",
        "Pronúncia aprimorada",
        "Vocabulário expandido",
        "Confiança na fala"
      ],
      duration: "45 min/aula",
      level: "Intermediário+",
      highlight: "Fluência",
      color: "from-brand-primary to-brand-accent"
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-accent/20 px-4 py-2 rounded-full text-brand-dark font-medium">
            <Trophy size={18} />
            <span>Cursos e Aulas</span>
          </div>
          
          <h2 className="text-section-title text-brand-dark">
            Encontre o Curso Ideal para Você
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Oferecemos diferentes modalidades de ensino para atender suas necessidades 
            específicas, desde aulas particulares até preparação para exames internacionais.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {courses.map((course, index) => {
            const IconComponent = course.icon;
            return (
              <Card key={index} className="hover-lift smooth-transition border-0 shadow-lg relative overflow-hidden">
                {/* Highlight Badge */}
                <div className={`absolute top-4 right-4 bg-gradient-to-r ${course.color} text-white px-3 py-1 rounded-full text-xs font-medium`}>
                  {course.highlight}
                </div>

                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-brand-dark">{course.title}</CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                        <div className="flex items-center space-x-1">
                          <Clock size={14} />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star size={14} />
                          <span>{course.level}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {course.description}
                  </CardDescription>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-brand-dark text-sm">O que inclui:</h4>
                    <ul className="space-y-1">
                      {course.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-brand-secondary rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button 
                    variant="outline" 
                    className="w-full group"
                    onClick={scrollToContact}
                  >
                    Saiba mais
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-brand-primary to-brand-secondary rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Não sabe qual curso escolher?
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Vamos conversar! Farei uma avaliação gratuita para identificar 
            a melhor opção para seus objetivos.
          </p>
          <Button 
            variant="accent" 
            size="lg"
            onClick={scrollToContact}
            className="group"
          >
            Agendar Avaliação Gratuita
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;

