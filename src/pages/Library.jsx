import React, { useState, useEffect } from 'react';
import { Search, Grid, List as ListIcon } from 'lucide-react';
import ResourceCard from '../components/ResourceCard';
import { departments } from '../data/mockResources';
import { supabase } from '../supabaseClient';

const Library = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('Tous');
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);

    // Categories for tabs
    const categories = ['Tous', ...departments];

    useEffect(() => {
        fetchResources();
    }, [selectedDept, searchTerm]);

    const fetchResources = async () => {
        setLoading(true);
        try {
            let query = supabase
                .from('resources')
                .select('*, profiles(full_name)')
                .eq('status', 'validated');

            if (selectedDept !== 'Tous') {
                query = query.eq('department', selectedDept);
            }

            if (searchTerm) {
                query = query.or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`);
            }

            const { data, error } = await query;

            if (error) throw error;
            setResources(data || []);
        } catch (error) {
            console.error('Error fetching resources:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8 pb-12">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Bibliothèque Médicale</h1>
                <p className="text-slate-500 text-lg max-w-2xl">
                    Accédez à plus de 1500 ressources numériques, livres, thèses et revues médicales pour vos recherches.
                </p>
            </div>

            {/* Filter Tabs & Search */}
            <div className="flex flex-col gap-6">
                {/* Search Bar - Full Width for mobile, adjusted for desktop */}
                <div className="relative max-w-2xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Rechercher par titre, auteur ou ISBN..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-white border-0 border-slate-200 rounded-full shadow-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                    />
                </div>

                {/* Tabs Scrollable */}
                <div className="flex items-center gap-3 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedDept(cat)}
                            className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all
                                ${selectedDept === cat
                                    ? 'bg-primary-600 text-white shadow-md shadow-primary-500/30'
                                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 hover:border-slate-300'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                    <p className="text-sm text-slate-500 font-medium">
                        Affichage de <span className="text-slate-900 font-bold">{resources.length}</span> résultats
                    </p>
                    <div className="flex bg-white rounded-lg p-1 border border-slate-200">
                        <button className="p-1.5 rounded bg-slate-100 text-slate-900"><Grid className="w-5 h-5" /></button>
                        <button className="p-1.5 rounded text-slate-400 hover:text-slate-600"><ListIcon className="w-5 h-5" /></button>
                    </div>
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="py-20 flex justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
            ) : resources.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {resources.map(resource => (
                        <ResourceCard key={resource.id} resource={resource} />
                    ))}
                </div>
            ) : (
                <div className="py-20 text-center">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Aucune ressource trouvée</h3>
                    <p className="text-slate-500">Essayez de changer de catégorie ou de terme de recherche.</p>
                </div>
            )}
        </div>
    );
};

export default Library;
