import React from 'react';
import { Link } from 'react-router-dom';
import { Book, CheckCircle, Clock, PlayCircle, Download, FileText, Calendar, Bell, ChevronRight, Bookmark } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import ResourceCard from '../components/ResourceCard'; // Reusing for recent list if suitable or creating mini-variant

const Home = () => {
    const { user, profile } = useAuth();
    const userName = profile?.full_name?.split(' ')[0] || 'Étudiant';

    // Mock stats
    const stats = [
        { label: 'Livres consultés', value: '24', icon: Book, color: 'bg-blue-50 text-blue-600' },
        { label: 'Modules Validés', value: '8/12', icon: CheckCircle, color: 'bg-emerald-50 text-emerald-600' },
        { label: "Heures d'étude", value: '126h', icon: Clock, color: 'bg-amber-50 text-amber-600' },
    ];

    // Mock recent resources (can be replaced by real data fetch)
    const recentResources = [
        { id: 1, title: 'Guide Pratique des Soins Infirmiers 2024', type: 'book', department: 'Soins Infirmiers', date: 'Ajouté hier' },
        { id: 2, title: 'Thèse: Prévalence du Paludisme à Lomé', type: 'thesis', department: 'Bibliothèque Universitaire', date: 'Ajouté il y a 2 jours' },
        { id: 3, title: 'Présentation: Les Urgences Vitales', type: 'video', department: 'Dr. Tchamie', date: 'Ajouté il y a 3 jours' },
    ];

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Bonjour, {userName} 👋</h1>
                    <p className="text-slate-500 mt-1">Prêt à continuer votre apprentissage aujourd'hui ?</p>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.color}`}>
                            <stat.icon className="w-7 h-7" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Column (Left - 2/3) */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Continue Learning Section */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2 border-l-4 border-primary-600 pl-3">
                                <h2 className="text-lg font-bold text-slate-900">Reprendre l'apprentissage</h2>
                            </div>
                            <Link to="/library" className="text-sm font-semibold text-primary-600 hover:text-primary-700">Tout voir</Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Course Card 1 */}
                            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded md:uppercase tracking-wide">ANATOMIE</span>
                                    <PlayCircle className="w-8 h-8 text-slate-300 group-hover:text-primary-600 transition-colors" />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-1">Ostéologie du membre supérieur</h3>
                                <p className="text-xs text-slate-500 mb-4">Dr. Kossi A. • Chapitre 4</p>
                                <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
                                    <div className="bg-primary-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                                </div>
                                <p className="text-xs font-semibold text-slate-400 text-right">75% complété</p>
                            </div>

                            {/* Course Card 2 */}
                            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded md:uppercase tracking-wide">PHARMACOLOGIE</span>
                                    <PlayCircle className="w-8 h-8 text-slate-300 group-hover:text-primary-600 transition-colors" />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-1">Antibiotiques: Classification</h3>
                                <p className="text-xs text-slate-500 mb-4">Pr. Adjoa B. • Module 2</p>
                                <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
                                    <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '30%' }}></div>
                                </div>
                                <p className="text-xs font-semibold text-slate-400 text-right">30% complété</p>
                            </div>
                        </div>
                    </div>

                    {/* Recent Resources List */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
                                <h2 className="text-lg font-bold text-slate-900">Ressources Récentes</h2>
                            </div>
                            <div className="flex gap-2">
                                <button className="text-xs font-bold px-3 py-1.5 bg-primary-600 text-white rounded-full">Tout</button>
                                <button className="text-xs font-bold px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-full hover:bg-slate-50">Cardiologie</button>
                                <button className="text-xs font-bold px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-full hover:bg-slate-50">Pédiatrie</button>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                            {recentResources.map((item, i) => (
                                <div key={item.id} className={`p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors ${i !== recentResources.length - 1 ? 'border-b border-slate-50' : ''}`}>
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 
                                        ${item.type === 'book' ? 'bg-red-50 text-red-500' :
                                            item.type === 'thesis' ? 'bg-blue-50 text-blue-500' : 'bg-orange-50 text-orange-500'}`}>
                                        {item.type === 'book' ? <FileText className="w-5 h-5" /> :
                                            item.type === 'thesis' ? <FileText className="w-5 h-5" /> : <PlayCircle className="w-5 h-5" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-bold text-slate-900 truncate">{item.title}</h4>
                                        <p className="text-xs text-slate-500 truncate">{item.department} • {item.date}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                                            <Bookmark className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                                            <Download className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar (Right - 1/3) */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Announcements Widget */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Actualités Département</h3>

                        <div className="space-y-4">
                            <div className="border-l-2 border-yellow-400 pl-3">
                                <p className="text-xs text-yellow-600 font-bold mb-0.5">15 Mai 2024</p>
                                <p className="text-sm font-semibold text-slate-800 leading-snug">Conférence sur la Santé Publique au Togo</p>
                            </div>
                            <div className="border-l-2 border-emerald-500 pl-3">
                                <p className="text-xs text-emerald-600 font-bold mb-0.5">18 Mai 2024</p>
                                <p className="text-sm font-semibold text-slate-800 leading-snug">Date limite de dépôt des mémoires</p>
                            </div>
                        </div>

                        <button className="w-full mt-5 py-2.5 text-xs font-bold text-primary-600 border border-primary-100 rounded-lg hover:bg-primary-50 transition-colors">
                            Voir toutes les annonces
                        </button>
                    </div>

                    {/* Upcoming Validations */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Prochaines Validations</h3>

                        <div className="space-y-3">
                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                                <div className="bg-white p-2 rounded-lg text-center min-w-[50px] shadow-sm">
                                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Juin</span>
                                    <span className="block text-lg font-bold text-slate-900">10</span>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Biochimie Clinique</p>
                                    <p className="text-xs text-slate-500">08:00 - Amphi A</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                                <div className="bg-white p-2 rounded-lg text-center min-w-[50px] shadow-sm">
                                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Juin</span>
                                    <span className="block text-lg font-bold text-slate-900">14</span>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Sémiologie</p>
                                    <p className="text-xs text-slate-500">14:00 - Salle 12</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Support */}
                    <div className="bg-slate-100 rounded-2xl p-6 text-center">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-md text-blue-500">
                            <Bell className="w-6 h-6" />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-1">Besoin d'aide ?</h4>
                        <p className="text-xs text-slate-500 mb-4">Contactez le secrétariat académique</p>
                        <button className="text-xs font-bold text-primary-600 hover:underline">Contacter le support</button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Home;
