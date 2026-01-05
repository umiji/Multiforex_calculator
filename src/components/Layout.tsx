import React from 'react';
import { LayoutDashboard, TrendingUp, Settings } from 'lucide-react';


interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="p-2 bg-indigo-600 rounded-lg shadow-sm">
                            <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                            Multi-Forex
                        </h1>
                    </div>

                    <nav className="hidden md:flex items-center space-x-6">
                        <a href="#" className="flex items-center space-x-2 text-slate-600 hover:text-indigo-600 transition-colors">
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                        </a>
                        {/* Setting placeholder */}
                        <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                            <Settings size={20} />
                        </button>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-7xl">
                {children}
            </main>

            <footer className="border-t border-slate-200 mt-auto bg-white py-6">
                <div className="container mx-auto px-4 text-center text-slate-400 text-sm">
                    <p>© {new Date().getFullYear()} Multi-Forex. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};
