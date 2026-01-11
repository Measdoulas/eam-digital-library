import React from 'react';
import { Menu, Search, Bell, User } from 'lucide-react';

const Header = () => {
    return (
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 fixed top-0 right-0 left-0 md:left-64 z-20 px-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <button className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                    <Menu className="w-6 h-6" />
                </button>

                <div className="hidden sm:flex items-center bg-slate-100 rounded-full px-4 py-2 w-64 md:w-96 border border-transparent focus-within:border-primary-300 focus-within:ring-2 focus-within:ring-primary-100 focus-within:bg-white transition-all">
                    <Search className="w-4 h-4 text-slate-400 mr-2" />
                    <input
                        type="text"
                        placeholder="Rechercher une ressource..."
                        className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-400 text-slate-700"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

                <button className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200">
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                        E
                    </div>
                    <div className="hidden md:block text-left">
                        <p className="text-sm font-medium text-slate-700 leading-none">Étudiant</p>
                        <p className="text-[10px] text-slate-500 font-medium">Anesthésie</p>
                    </div>
                </button>
            </div>
        </header>
    );
};

export default Header;
