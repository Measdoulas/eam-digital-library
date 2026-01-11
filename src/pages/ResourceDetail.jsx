import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Heart, User, Calendar, FileText, AlertCircle } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../contexts/AuthContext';

const ResourceDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [resource, setResource] = useState(null);
    const [loading, setLoading] = useState(true);
    const [documentUrl, setDocumentUrl] = useState(null);
    const [error, setError] = useState(null);
    const [viewMode, setViewMode] = useState(false); // false = preview/button, true = active viewer

    useEffect(() => {
        const fetchResource = async () => {
            try {
                const { data, error } = await supabase
                    .from('resources')
                    .select('*, profiles(full_name)')
                    .eq('id', id)
                    .single();

                if (error) throw error;
                setResource(data);

                // Increment views (fire and forget)
                supabase.rpc('increment_views', { row_id: id }).catch(console.error); // Need to implement RPC or simple update

                // If it's a video, we rely on video_url. If document, we need signed URL.
                if (data.file_path) {
                    const { data: signData, error: signError } = await supabase.storage
                        .from('documents')
                        .createSignedUrl(data.file_path, 3600); // 1 hour validity

                    if (signError) console.error("Error signing URL:", signError);
                    else setDocumentUrl(signData.signedUrl);
                }

            } catch (error) {
                console.error('Error fetching resource:', error);
                setError("Impossible de charger la ressource.");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchResource();
    }, [id]);

    const getYoutubeId = (url) => {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
                <p className="text-slate-500">Chargement de la ressource...</p>
            </div>
        );
    }

    if (error || !resource) {
        return (
            <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-slate-900">{error || "Ressource introuvable"}</h2>
                <Link to="/library" className="text-primary-600 hover:underline mt-4 inline-block">
                    Retour à la bibliothèque
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            {/* Back Button */}
            <Link to="/library" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-6">
                <ArrowLeft className="w-4 h-4" />
                Retour à la bibliothèque
            </Link>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                {/* Content Viewer */}
                <div className="bg-slate-900 aspect-video w-full flex items-center justify-center relative group overflow-hidden">
                    {resource.type === 'video' && resource.video_url ? (
                        <iframe
                            className="w-full h-full"
                            src={`https://www.youtube.com/embed/${getYoutubeId(resource.video_url)}`}
                            title={resource.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : resource.file_path && documentUrl ? (
                        viewMode ? (
                            <iframe
                                src={documentUrl}
                                className="w-full h-full"
                                title="Document Viewer"
                            />
                        ) : (
                            <div className="text-center text-white">
                                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                <p className="font-medium mb-4">Document PDF disponible</p>
                                <button
                                    onClick={() => setViewMode(true)}
                                    className="px-6 py-3 bg-white text-slate-900 rounded-lg hover:bg-slate-100 font-bold transition-colors"
                                >
                                    Lire le document
                                </button>
                            </div>
                        )
                    ) : (
                        <div className="text-center text-white p-4">
                            <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50 text-amber-500" />
                            <p className="font-medium">Aperçu indisponible</p>
                            <p className="text-sm opacity-75 mt-1">Le fichier n'est pas accessible ou le lien est invalide.</p>
                        </div>
                    )}
                </div>

                {/* Info Section */}
                <div className="p-8">
                    <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between mb-6 border-b border-slate-100 pb-6">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full uppercase tracking-wide">
                                    {resource.department || 'Général'}
                                </span>
                                <span className="text-xs font-medium text-slate-400 capitalize">
                                    {resource.type}
                                </span>
                            </div>
                            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                                {resource.title}
                            </h1>
                            <div className="flex items-center gap-4 text-sm text-slate-500">
                                <div className="flex items-center gap-1.5">
                                    <User className="w-4 h-4" />
                                    {resource.profiles?.full_name || 'Auteur inconnu'}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-4 h-4" />
                                    {new Date(resource.created_at).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            {documentUrl && (
                                <a
                                    href={documentUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg shadow-sm shadow-primary-500/20 transition-all font-medium"
                                >
                                    <Download className="w-4 h-4" />
                                    <span>Télécharger</span>
                                </a>
                            )}
                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg border border-slate-200 transition-colors">
                                <Heart className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg border border-slate-200 transition-colors">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-4">
                            <h3 className="text-lg font-bold text-slate-900">Description</h3>
                            <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                                {resource.description}
                            </p>

                            <div className="pt-4">
                                <h4 className="text-sm font-bold text-slate-900 mb-2">Mots-clés</h4>
                                <div className="flex flex-wrap gap-2">
                                    {resource.tags?.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-6 h-fit border border-slate-100">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                                Informations
                            </h3>
                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between py-2 border-b border-slate-200/60">
                                    <span className="text-slate-500">Format</span>
                                    <span className="font-medium text-slate-800 uppercase">{resource.type === 'video' ? 'MP4 / Youtube' : 'PDF'}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-slate-200/60">
                                    <span className="text-slate-500">Licence</span>
                                    <span className="font-medium text-slate-800">CC BY-NC-SA</span>
                                </div>
                                {/* Add more metadata if available */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResourceDetail;
