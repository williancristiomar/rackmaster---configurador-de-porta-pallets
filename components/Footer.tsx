import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-lg font-bold mb-4">RackMaster Solutions</h3>
                        <p className="text-slate-400 text-sm">
                            Líder em soluções de armazenamento inteligente para a indústria moderna.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-orange-400">Suporte</h4>
                        <ul className="text-sm text-slate-400 space-y-2">
                            <li>Manual de Montagem</li>
                            <li>Manutenção Preventiva</li>
                            <li>Cálculo de Carga</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-orange-400">Contato</h4>
                        <p className="text-sm text-slate-400">contato@rackmaster.com.br</p>
                        <p className="text-sm text-slate-400">0800 123 4567</p>
                    </div>
                </div>
                <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-xs">
                    &copy; 2024 RackMaster. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};
