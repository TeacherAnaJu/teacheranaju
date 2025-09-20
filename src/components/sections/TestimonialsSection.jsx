import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Button } from '../ui/Button';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Maria Silva",
      role: "Executiva de Marketing",
      content: "A Teacher Ana Ju transformou completamente minha relação com o inglês. Suas aulas são dinâmicas, personalizadas e sempre me deixam motivada a continuar aprendendo. Em 6 meses, consegui a promoção que tanto queria!",
      rating: 5,
      achievement: "Promoção conquistada"
    },
    {
      name: "João Santos",
      role: "Estudante de Engenharia",
      content: "Precisava do TOEFL para meu intercâmbio e a Ana Ju me preparou de forma excepcional. Sua metodologia é eficiente e o suporte emocional fez toda a diferença. Consegui a nota que precisava!",
      rating: 5,
      achievement: "TOEFL aprovado"
    },
    {
      name: "Ana Carolina",
      role: "Médica",
      content: "Como médica, preciso estar sempre atualizada com literatura internacional. As aulas de conversação da Teacher Ana Ju me deram a confiança que eu precisava para participar de congressos internacionais.",
      rating: 5,
      achievement: "Fluência em congressos"
    },
    {
      name: "Pedro Oliveira",
      role: "Empresário",
      content: "Tentei aprender inglês várias vezes e sempre desistia. Com a Ana Ju foi diferente - ela tornou o aprendizado leve e prazeroso. Hoje me comunico com confiança com meus parceiros internacionais.",
      rating: 5,
      achievement: "Negócios internacionais"
    },
    {
      name: "Carla Mendes",
      role: "Professora",
      content: "A abordagem humanizada da Teacher Ana Ju é inspiradora. Ela não apenas ensina inglês, mas também nos ensina a acreditar em nosso potencial. Recomendo de olhos fechados!",
      rating: 5,
      achievement: "Confiança renovada"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-brand-background/30 paper-texture">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-primary/10 px-4 py-2 rounded-full text-brand-primary font-medium">
            <Quote size={18} />
            <span>Depoimentos</span>
          </div>
          
          <h2 className="text-section-title text-brand-dark">
            O que Meus Alunos Dizem
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nada me deixa mais feliz do que ver o progresso e a satisfação dos meus alunos. 
            Confira alguns depoimentos de quem já transformou sua vida com o inglês.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
            {/* Background Quote */}
            <Quote size={120} className="absolute top-4 right-4 text-brand-background opacity-50" />
            
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} size={24} className="text-brand-accent fill-current" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed text-center mb-8 font-medium">
                "{testimonials[currentTestimonial].content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-full flex items-center justify-center">
                  <User size={24} className="text-white" />
                </div>
                <div className="text-center">
                  <div className="font-semibold text-brand-dark text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-gray-600">
                    {testimonials[currentTestimonial].role}
                  </div>
                  <div className="text-brand-primary font-medium text-sm">
                    {testimonials[currentTestimonial].achievement}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full"
            >
              <ChevronLeft size={20} />
            </Button>

            {/* Dots */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-brand-primary scale-125'
                      : 'bg-gray-300 hover:bg-brand-secondary'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full"
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-brand-primary mb-2">98%</div>
            <div className="text-gray-600">Taxa de Satisfação</div>
          </div>
          <div className="text-center bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-brand-primary mb-2">200+</div>
            <div className="text-gray-600">Alunos Transformados</div>
          </div>
          <div className="text-center bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-brand-primary mb-2">5+</div>
            <div className="text-gray-600">Anos de Experiência</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

