
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Visualizer3D } from './Visualizer3D';
import { RackConfig, ColumnColor, BeamColor } from '../types';
import { Plus, Minus, ShoppingCart, Weight, DollarSign, Settings2 } from 'lucide-react';

interface Props {
  config: RackConfig;
  setConfig: React.Dispatch<React.SetStateAction<RackConfig>>;
}

export const ConfiguratorPage: React.FC<Props> = ({ config, setConfig }) => {
  const navigate = useNavigate();

  const weight = useMemo(() => {
    return config.levels * config.bays * 300;
  }, [config.levels, config.bays]);

  const isCustomColor = config.columnColor !== ColumnColor.BLUE || config.beamColor !== BeamColor.ORANGE;
  const pricePerKg = isCustomColor ? 17 : 15;
  const totalPrice = weight * pricePerKg;

  const updateLevels = (delta: number) => {
    setConfig(prev => ({
      ...prev,
      levels: Math.max(1, Math.min(4, prev.levels + delta))
    }));
  };

  const updateBays = (delta: number) => {
    setConfig(prev => ({
      ...prev,
      bays: Math.max(1, Math.min(5, prev.bays + delta))
    }));
  };

  return (
    <div className="w-full lg:h-[calc(100vh-64px)] overflow-hidden">
      <div className="max-w-[1600px] mx-auto h-full px-4 lg:px-8 py-4 flex flex-col lg:flex-row-reverse gap-6">
        {/* Right Side: 3D Visualization */}
        <div className="flex-grow h-[400px] lg:h-full">
          <Visualizer3D config={config} />
        </div>

        {/* Left Side: Controls */}
        <div className="w-full lg:w-[420px] h-full flex flex-col gap-4 overflow-y-auto pr-1 custom-scrollbar">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 shrink-0">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
               <Settings2 className="text-blue-600" size={20} /> Personalize seu Projeto
            </h2>

            {/* Dimensional Controls */}
            <div className="grid grid-cols-1 gap-6 mb-8">
              <div>
                <label className="text-[11px] font-bold text-slate-500 block mb-3 uppercase tracking-wider">Quantidade de Andares</label>
                <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                  <button 
                    onClick={() => updateLevels(-1)}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-blue-600 hover:bg-blue-50 transition-all active:scale-90"
                  >
                    <Minus size={20} />
                  </button>
                  <div className="text-center">
                    <span className="text-2xl font-black block leading-none text-orange-500">{config.levels}</span>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">Níveis (Max 4)</span>
                  </div>
                  <button 
                    onClick={() => updateLevels(1)}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-blue-600 hover:bg-blue-50 transition-all active:scale-90"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 block mb-3 uppercase tracking-wider">Quantidade de Prédios</label>
                <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                  <button 
                    onClick={() => updateBays(-1)}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-blue-600 hover:bg-blue-50 transition-all active:scale-90"
                  >
                    <Minus size={20} />
                  </button>
                  <div className="text-center">
                    <span className="text-2xl font-black block leading-none text-orange-500">{config.bays}</span>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">Conjuntos (Max 5)</span>
                  </div>
                  <button 
                    onClick={() => updateBays(1)}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-blue-600 hover:bg-blue-50 transition-all active:scale-90"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Color Controls */}
            <div className="space-y-6">
              <div>
                <label className="text-[11px] font-bold text-slate-500 block mb-3 uppercase tracking-wider">Cores das Colunas</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.values(ColumnColor).map((color) => (
                    <button
                      key={color}
                      onClick={() => setConfig(prev => ({ ...prev, columnColor: color }))}
                      className={`text-xs font-semibold py-2 px-3 rounded-lg border transition-all ${
                        config.columnColor === color 
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 block mb-3 uppercase tracking-wider">Cores das Longarinas</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.values(BeamColor).map((color) => (
                    <button
                      key={color}
                      onClick={() => setConfig(prev => ({ ...prev, beamColor: color }))}
                      className={`text-xs font-semibold py-2 px-3 rounded-lg border transition-all ${
                        config.beamColor === color 
                          ? 'bg-orange-500 text-white border-orange-500 shadow-md' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-orange-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Weight Card */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden shrink-0 mb-4">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12"></div>
            
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Weight size={16} className="text-orange-400" />
                <span className="text-xs font-medium">Peso Estrutural</span>
              </div>
              <span className="text-base font-bold">{weight.toLocaleString()} kg</span>
            </div>
            
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-slate-400">
                <DollarSign size={16} className="text-blue-400" />
                <span className="text-xs font-medium">Preço por quilo</span>
              </div>
              <span className="text-base font-bold">R$ {pricePerKg.toFixed(2)}</span>
            </div>

            <div className="mb-6">
              <p className="text-[9px] text-slate-400 mb-1 uppercase tracking-widest font-bold">Investimento Estimado</p>
              <p className="text-3xl font-black text-white">R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            </div>

            <button 
              onClick={() => navigate('/pagamento')}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-black text-base flex items-center justify-center gap-3 transition-all shadow-lg active:scale-[0.98]"
            >
              <ShoppingCart size={20} />
              FINALIZAR PEDIDO
            </button>
            
            {isCustomColor && (
              <p className="text-[9px] text-orange-400 mt-4 text-center font-bold">
                * Acréscimo por cores especiais aplicado
              </p>
            )}
          </div>
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
};
