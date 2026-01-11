import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    BookOpen,
    Home,
    Video,
    FileText,
    PlusCircle,
    Settings,
    LogOut,
    Files,
    Link as LinkIcon,
    CheckCircle2
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: Home, label: 'Accueil', path: '/' },
        { icon: BookOpen, label: 'Bibliothèque', path: '/library' },
        { icon: Video, label: 'Vidéos', path: '/videos' },
        { icon: Files, label: 'Mémoires', path: '/theses' },
        { icon: FileText, label: 'Documents', path: '/documents' },
        { icon: LinkIcon, label: 'Liens Utiles', path: '/links' },
    ];

    const protectedItems = [
        { icon: PlusCircle, label: 'Soumettre', path: '/submit' },
        { icon: CheckCircle2, label: 'Validation', path: '/validation' },
    ];

    return (
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-30 hidden md:flex font-sans">
            <div className="h-20 flex items-center px-6 border-b border-dashed border-slate-200">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/30">
                        <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h1 className="text-lg font-extrabold text-slate-900 leading-none tracking-tight">EAM</h1>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Digital Library</span>
                    </div>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Menu Principal
                </p>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group
              ${isActive
                                ? 'bg-primary-50 text-primary-700 shadow-sm border border-primary-100'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`
                        }
                    >
                        <item.icon className="w-5 h-5 transition-colors group-hover:text-primary-500" />
                        {item.label}
                    </NavLink>
                ))}

                <div className="my-6 border-t border-slate-100 dark:border-slate-800"></div>

                <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Gestion
                </p>

                {protectedItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group
              ${isActive
                                ? 'bg-primary-50 text-primary-700 shadow-sm'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`
                        }
                    >
                        <item.icon className="w-5 h-5 transition-colors group-hover:text-primary-500" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-100 bg-slate-50">
                <button className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50">
                    <LogOut className="w-5 h-5" />
                    Déconnexion
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
