import React, { useState } from 'react';
import { Mail, MessageCircle, Instagram, Send, MapPin, Clock, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui você pode integrar com um serviço de email ou backend
    console.log('Form submitted:', formData);
    alert('Mensagem enviada! Entrarei em contato em breve.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Resposta rápida e direta",
      contact: "(11) 99999-9999",
      action: "Chamar no WhatsApp",
      color: "from-green-500 to-green-600",
      href: "https://wa.me/5511999999999"
    },
    {
      icon: Instagram,
      title: "Instagram",
      description: "Conteúdo e dicas diárias",
      contact: "@teacher.anaju",
      action: "Seguir no Instagram",
      color: "from-pink-500 to-purple-600",
      href: "https://instagram.com/teacher.anaju"
    },
    {
      icon: Mail,
      title: "E-mail",
      description: "Para contatos formais",
      contact: "ana.ju@email.com",
      action: "Enviar E-mail",
      color: "from-blue-500 to-blue-600",
      href: "mailto:ana.ju@email.com"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-accent/20 px-4 py-2 rounded-full text-brand-dark font-medium">
            <Send size={18} />
            <span>Contato</span>
          </div>
          
          <h2 className="text-section-title text-brand-dark">
            Vamos Começar Sua Jornada?
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Estou aqui para ajudar você a alcançar seus objetivos no inglês. 
            Entre em contato e vamos conversar sobre como posso transformar seu aprendizado.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-brand-dark">
                  Envie uma Mensagem
                </CardTitle>
                <p className="text-gray-600">
                  Preencha o formulário e entrarei em contato em até 24 horas.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-brand-dark mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-brand-dark mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-dark mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                      placeholder="seu@email.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-brand-dark mb-2">
                      Mensagem *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Conte-me sobre seus objetivos com o inglês, seu nível atual e como posso ajudar..."
                    />
                  </div>
                  
                  <Button type="submit" variant="default" size="lg" className="w-full group">
                    Enviar Mensagem
                    <Send size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Methods & Info */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-brand-dark mb-6">
                Outras Formas de Contato
              </h3>
              
              {contactMethods.map((method, index) => {
                const IconComponent = method.icon;
                return (
                  <Card key={index} className="hover-lift smooth-transition border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${method.color} flex items-center justify-center`}>
                          <IconComponent size={24} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-brand-dark">{method.title}</h4>
                          <p className="text-sm text-gray-600">{method.description}</p>
                          <p className="text-brand-primary font-medium">{method.contact}</p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(method.href, '_blank')}
                        >
                          {method.action}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Additional Info */}
            <Card className="bg-gradient-to-br from-brand-primary to-brand-secondary text-white border-0">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Informações Importantes</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Clock size={18} className="text-brand-accent" />
                    <span>Atendimento: Segunda a Sexta, 8h às 18h</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin size={18} className="text-brand-accent" />
                    <span>Aulas online e presenciais (São Paulo)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone size={18} className="text-brand-accent" />
                    <span>Primeira consulta sempre gratuita</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="bg-brand-background/50 rounded-xl p-6 text-center">
              <h4 className="text-lg font-semibold text-brand-dark mb-2">
                Pronto para começar?
              </h4>
              <p className="text-gray-600 mb-4">
                Agende sua aula experimental gratuita agora mesmo!
              </p>
              <Button
                variant="accent"
                size="lg"
                onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
                className="group"
              >
                Agendar Aula Gratuita
                <MessageCircle size={20} className="ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

