
import React from 'react';
import { RackConfig, ColumnColor, BeamColor } from '../types';
import { CreditCard, Truck, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  config: RackConfig;
}

export const CheckoutPage: React.FC<Props> = ({ config }) => {
  const weight = config.levels * config.bays * 300;
  const isCustomColor = config.columnColor !== ColumnColor.BLUE || config.beamColor !== BeamColor.ORANGE;
  const pricePerKg = isCustomColor ? 17 : 15;
  const totalPrice = weight * pricePerKg;

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Finalize sua Compra</h1>
        <p className="text-slate-500">Revise os detalhes do seu projeto de porta-pallets personalizado.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Resumo do Pedido</h2>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Módulos (Prédios)</span>
              <span className="font-bold">{config.bays} unidade(s)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Níveis de Carga</span>
              <span className="font-bold">{config.levels} nível(is)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Cor das Colunas</span>
              <span className="font-bold">{config.columnColor}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Cor das Longarinas</span>
              <span className="font-bold">{config.beamColor}</span>
            </div>
            <div className="flex justify-between text-sm pt-4 border-t border-slate-50">
              <span className="text-slate-500">Peso Total</span>
              <span className="font-bold">{weight} kg</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Preço unitário por kg</span>
              <span className="font-bold">R$ {pricePerKg.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <div className="flex justify-between items-center">
              <span className="text-blue-900 font-bold">Total Final</span>
              <span className="text-2xl font-black text-blue-900">
                R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
          
          <Link to="/configurar" className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-blue-600 transition-colors">
            <ArrowLeft size={16} /> Voltar para o configurador
          </Link>
        </div>

        {/* Payment Methods */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <CreditCard size={20} className="text-blue-600" /> Forma de Pagamento
            </h2>
            
            <div className="space-y-3">
              <PaymentOption label="Cartão de Crédito" description="Até 12x sem juros" selected />
              <PaymentOption label="Boleto Bancário" description="5% de desconto à vista" />
              <PaymentOption label="PIX" description="Aprovação imediata" />
            </div>

            <button className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-orange-100">
              Confirmar Pagamento
            </button>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-400">
                <Truck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Prazo de Entrega</h4>
                <p className="text-xs text-slate-500">Estimado em 10 a 15 dias úteis após fabricação.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-50 grayscale">
         <img src="https://picsum.photos/id/20/100/40" alt="Visa" />
         <img src="https://picsum.photos/id/21/100/40" alt="Mastercard" />
         <img src="https://picsum.photos/id/22/100/40" alt="Boleto" />
      </div>
    </div>
  );
};

const PaymentOption: React.FC<{ label: string; description: string; selected?: boolean }> = ({ label, description, selected }) => (
  <div className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex justify-between items-center ${
    selected ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white hover:border-slate-200'
  }`}>
    <div>
      <p className={`font-bold text-sm ${selected ? 'text-blue-900' : 'text-slate-700'}`}>{label}</p>
      <p className="text-xs text-slate-500">{description}</p>
    </div>
    {selected && <CheckCircle className="text-blue-600" size={20} />}
  </div>
);
