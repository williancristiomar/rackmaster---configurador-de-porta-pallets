import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

interface NavbarProps {
    resetToDefault: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ resetToDefault }) => {
    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" onClick={resetToDefault} className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                            <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>
                        </div>
                        <span className="text-xl font-bold text-slate-800 tracking-tight">RackMaster</span>
                    </Link>

                    <div className="flex gap-8 items-center">
                        <Link
                            to="/"
                            onClick={resetToDefault}
                            className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors bg-gray-50 px-4 py-2 rounded-lg border border-gray-100"
                        >
                            <Home size={18} />
                            Início
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};
