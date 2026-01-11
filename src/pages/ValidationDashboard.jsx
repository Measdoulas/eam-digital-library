import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, XCircle, FileText, User, Calendar, Eye, Clock, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ValidationDashboard = () => {
    const { user, profile, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [pendingResources, setPendingResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null); // id of resource being processed

    useEffect(() => {
        if (!authLoading) {
            if (!user) {
                navigate('/login');
                return;
            }
            // Simple role check (ideally also protected by RLS)
            if (profile && !['committee', 'admin', 'teacher'].includes(profile.role)) { // Allowing teacher to see but committee validates? Specs say Committee validates.
                // For MVP, if profile is null or role is student, maybe redirect or show unauthorized.
                // Let's allow 'committee' and 'admin'.
                // For demo purposes, we might want to relax this or ensure we have a committee user.
                // I'll keep it strict but simple:
                if (profile.role !== 'committee' && profile.role !== 'admin') {
                    // console.warn("Access denied: " + profile.role); 
                    // navigate('/'); // Redirect to home
                }
            }
            fetchPendingResources();
        }
    }, [user, profile, authLoading, navigate]);

    const fetchPendingResources = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('resources')
                .select('*, profiles(full_name, role)')
                .eq('status', 'pending')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setPendingResources(data || []);
        } catch (error) {
            console.error('Error fetching pending resources:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id, action, currentStatus) => { // action: 'approve' | 'reject'
        if (actionLoading) return;
        setActionLoading(id);

        const newStatus = action === 'approve' ? 'validated' : 'rejected';

        try {
            const { error } = await supabase
                .from('resources')
                .update({ status: newStatus })
                .eq('id', id);

            if (error) throw error;

            // Log validation (optional for MVP but good habit)
            // await supabase.from('validation_logs').insert({...})

            setPendingResources(current => current.filter(r => r.id !== id));
            // Could show a toast here
        } catch (error) {
            console.error(`Error ${action} resource:`, error);
            alert("Une erreur est survenue.");
        } finally {
            setActionLoading(null);
        }
    };

    if (authLoading) return <div>Chargement...</div>;

    if (profile && !['committee', 'admin'].includes(profile.role)) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                <AlertTriangle className="w-12 h-12 text-amber-500 mb-4" />
                <h2 className="text-xl font-bold text-slate-900">Accès Refusé</h2>
                <p className="text-slate-500 max-w-md mt-2">
                    Cet espace est réservé aux membres du comité de validation.
                    Si vous pensez que c'est une erreur, contactez l'administrateur.
                </p>
                <Link to="/" className="mt-6 px-4 py-2 bg-primary-600 text-white rounded-lg">Retour à l'accueil</Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Tableau de Bord - Validation</h1>
                <p className="text-slate-500">Examinez et validez les ressources soumises par les étudiants et enseignants.</p>
            </div>

            {/* Quick Stats (Mocked or Real counts) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm font-medium">En attente</p>
                            <p className="text-2xl font-bold text-slate-900">{pendingResources.length}</p>
                        </div>
                    </div>
                </div>
                {/* Other stats could be fetched via count(*) queries if needed */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm opacity-50">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                            <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Validés (Total)</p>
                            <p className="text-2xl font-bold text-slate-900">-</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm opacity-50">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                            <XCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Rejetés (Total)</p>
                            <p className="text-2xl font-bold text-slate-900">-</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pending List */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                    <h2 className="font-bold text-slate-900">Documents en attente ({pendingResources.length})</h2>
                </div>

                {loading ? (
                    <div className="p-12 text-center text-slate-500">Chargement...</div>
                ) : pendingResources.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                        {pendingResources.map(resource => (
                            <div key={resource.id} className="p-6 flex flex-col md:flex-row items-start gap-6 hover:bg-slate-50 transition-colors">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <FileText className="w-6 h-6" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wide bg-slate-100 px-2 py-0.5 rounded-full">
                                            {resource.department || 'Général'}
                                        </span>
                                        <span className="text-xs text-slate-400">•</span>
                                        <span className="text-xs text-slate-400">Soumis le {new Date(resource.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">{resource.title}</h3>
                                    <p className="text-slate-500 text-sm mb-3">{resource.description}</p>

                                    <div className="flex items-center gap-4 text-sm text-slate-500">
                                        <div className="flex items-center gap-1.5">
                                            <User className="w-4 h-4" />
                                            {resource.profiles?.full_name || 'Auteur inconnu'}
                                        </div>
                                    </div>

                                    {/* Links to file */}
                                    {resource.video_url && <a href={resource.video_url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline mt-1 block">Voir Vidéo</a>}
                                    {/* For files, we need a download link. Supabase storage signed url or public url if possible. */}
                                </div>

                                <div className="flex items-center gap-3 self-center md:self-start">
                                    <Link
                                        to={`/resource/${resource.id}`}
                                        className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition"
                                        title="Voir le document"
                                    >
                                        <Eye className="w-5 h-5" />
                                    </Link>
                                    <button
                                        onClick={() => handleAction(resource.id, 'reject')}
                                        disabled={actionLoading === resource.id}
                                        className="px-4 py-2 border border-slate-200 text-red-600 font-medium rounded-lg hover:bg-red-50 transition disabled:opacity-50"
                                    >
                                        Rejeter
                                    </button>
                                    <button
                                        onClick={() => handleAction(resource.id, 'approve')}
                                        disabled={actionLoading === resource.id}
                                        className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 shadow-sm transition disabled:opacity-50"
                                    >
                                        {actionLoading === resource.id ? '...' : 'Valider'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-12 text-center text-slate-500">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="w-8 h-8 text-green-500" />
                        </div>
                        <p className="font-medium">Aucun document en attente !</p>
                        <p className="text-sm">Tout est à jour.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ValidationDashboard;
