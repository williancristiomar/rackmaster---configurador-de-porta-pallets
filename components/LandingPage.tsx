
import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Package, LayoutGrid, Zap, TrendingUp, Info } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-orange-50 py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-wider text-blue-700 uppercase bg-blue-100 rounded-full">
                Sistemas de Armazenagem Premium
              </span>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
                Otimize seu Espaço com <span className="text-blue-600">Inteligência</span> Logística
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                Transforme seu galpão em uma máquina de eficiência. Configure seu porta-pallet personalizado em 3D e receba o orçamento na hora.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/configurar" 
                  className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg shadow-orange-200"
                >
                  Monte Seu Modelo
                </Link>
                <button className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
                  Saiba Mais
                </button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop" 
                alt="Logística de Armazém" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-blue-50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">+40% Eficiência</p>
                    <p className="text-xs text-slate-500">Espaço Otimizado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Por que investir em Porta Pallets?</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <BenefitCard 
              icon={<LayoutGrid className="text-blue-600" size={32} />}
              title="Aproveitamento Vertical"
              description="Aumente sua capacidade de estoque sem precisar de um galpão maior, utilizando a altura total disponível."
            />
            <BenefitCard 
              icon={<Shield className="text-orange-500" size={32} />}
              title="Segurança Estrutural"
              description="Sistemas projetados para suportar altas cargas com estabilidade total, protegendo sua mercadoria e equipe."
            />
            <BenefitCard 
              icon={<Package className="text-blue-600" size={32} />}
              title="Acesso Direto"
              description="Diferente do blocado, o porta-pallet permite acesso individual a qualquer pallet sem movimentar os demais."
            />
          </div>
        </div>
      </section>

      {/* Logistics Tips Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Info className="text-blue-600" /> Dicas de Gestão de Estoque
              </h2>
              <div className="space-y-6">
                <Tip 
                  number="01"
                  title="Método FIFO (First In, First Out)"
                  description="Ideal para produtos perecíveis, garante que os itens que entraram primeiro sejam os primeiros a sair."
                />
                <Tip 
                  number="02"
                  title="Planejamento de Corredores"
                  description="Dimensione os corredores de acordo com suas empilhadeiras para evitar colisões e otimizar o tempo de manobra."
                />
                <Tip 
                  number="03"
                  title="Classificação Curva ABC"
                  description="Posicione produtos de alta rotatividade (A) em locais de fácil acesso para reduzir o tempo de picking."
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
                <h3 className="text-2xl font-bold mb-4">Logística Interna</h3>
                <p className="text-blue-100 mb-6 leading-relaxed">
                  Uma estrutura bem organizada é a base para um fluxo de caixa saudável. Evite perdas por validade e reduza custos operacionais com nossos sistemas.
                </p>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <div className="flex gap-4">
                    <Zap className="text-orange-400 shrink-0" />
                    <p className="text-sm">
                      Dica: Use identificadores de cores nas longarinas para sinalizar diferentes categorias de produtos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const BenefitCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="p-8 rounded-2xl border border-slate-100 bg-white hover:shadow-xl transition-all group">
    <div className="mb-6 group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
  </div>
);

const Tip: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
  <div className="flex gap-6 items-start">
    <span className="text-4xl font-black text-blue-100 leading-none">{number}</span>
    <div>
      <h4 className="font-bold text-slate-800 mb-1">{title}</h4>
      <p className="text-slate-500 text-sm">{description}</p>
    </div>
  </div>
);
