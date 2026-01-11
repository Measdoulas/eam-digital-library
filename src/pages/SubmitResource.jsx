import React, { useState } from 'react';
import { Upload, FileText, Video, Link as LinkIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
import { departments, resourceTypes } from '../data/mockResources';
import { supabase } from '../supabaseClient';
import { useAuth } from '../contexts/AuthContext';

const SubmitResource = () => {
    const { user, profile } = useAuth();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        type: 'document', // Changed default to generic internal type if needed, but 'document' maps to 'book'/'thesis' etc in UI?
        // The DB enum has: 'book', 'thesis', 'video', 'course', 'official_doc', 'other'
        // The UI below has 'document', 'video', 'link'.
        // We need to map UI types to DB types.
        department: '',
        tags: '',
        file: null,
        externalLink: ''
    });

    const [status, setStatus] = useState('idle'); // idle, submitting, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, file: e.target.files[0] });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            setErrorMessage("Vous devez être connecté pour soumettre une ressource.");
            return;
        }

        setStatus('submitting');
        setErrorMessage('');

        try {
            let file_path = null;
            let video_url = formData.externalLink;

            // map UI type to DB type (simplification for now)
            let dbType = 'other';
            if (formData.type === 'video') dbType = 'video';
            else if (formData.type === 'document') dbType = 'book'; // Defaulting to book or check tags?
            // Ideally add a specific dropdown for Resource Category (Thesis, Course, Book)
            // For now let's default to 'course' as generic document or let user pick.
            // Let's assume 'document' -> 'course' for now or add a selector.
            dbType = 'course';

            if (formData.type === 'video') dbType = 'video';

            // Upload file if present
            if (formData.file) {
                const fileExt = formData.file.name.split('.').pop();
                const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
                const filePath = `${user.id}/${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from('documents')
                    .upload(filePath, formData.file);

                if (uploadError) throw uploadError;
                file_path = filePath;
            }

            // Insert Resource Record
            const { error: insertError } = await supabase
                .from('resources')
                .insert([
                    {
                        title: formData.title,
                        description: formData.description,
                        type: dbType, // needing better mapping
                        department: formData.department,
                        tags: formData.tags.split(',').map(t => t.trim()),
                        file_path: file_path,
                        video_url: video_url,
                        author_id: user.id,
                        status: 'pending'
                    }
                ]);

            if (insertError) throw insertError;

            // Insert Validation Log (initial submission log)
            // We might need to fetch the inserted resource ID first?
            // Or just rely on 'pending' status.

            setStatus('success');
        } catch (error) {
            console.error('Error submitting resource:', error);
            setErrorMessage(error.message || "Une erreur est survenue lors de l'envoi.");
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Ressource soumise avec succès !</h2>
                <p className="text-slate-500 mb-8">
                    Votre document a été transmis au comité de validation de votre département.
                    Vous serez notifié dès qu'il sera traité.
                </p>
                <button
                    onClick={() => {
                        setFormData({
                            title: '',
                            description: '',
                            type: 'document',
                            department: '',
                            tags: '',
                            file: null,
                            externalLink: ''
                        });
                        setStatus('idle');
                    }}
                    className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition"
                >
                    Soumettre une autre ressource
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Soumettre une ressource</h1>
                <p className="text-slate-500">
                    Contribuez à la bibliothèque en partageant vos cours, mémoires ou vidéos.
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 bg-primary-50 border-b border-primary-100 flex items-start gap-4">
                    <AlertCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-primary-800">
                        <p className="font-semibold mb-1">Processus de validation</p>
                        <p>
                            Toutes les ressources soumises sont examinées par le comité pédagogique avant d'être publiées.
                            Assurez-vous d'avoir les droits de partage pour les documents fournis.
                        </p>
                    </div>
                </div>

                {status === 'error' && (
                    <div className="mx-6 mt-6 p-3 bg-red-50 text-red-700 rounded-lg text-sm flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {errorMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {/* Resource Type Selection */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-3">Type de ressource</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                { id: 'document', icon: FileText, label: 'Document PDF' },
                                { id: 'video', icon: Video, label: 'Vidéo' },
                                { id: 'link', icon: LinkIcon, label: 'Lien Externe' }
                            ].map((type) => (
                                <div
                                    key={type.id}
                                    onClick={() => setFormData({ ...formData, type: type.id })}
                                    className={`cursor-pointer border rounded-lg p-4 flex flex-col items-center gap-2 transition-all
                    ${formData.type === type.id
                                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                                        }`}
                                >
                                    <type.icon className="w-6 h-6" />
                                    <span className="font-medium text-sm">{type.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Main Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Titre du document</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="Ex: Protocole de prise en charge du paludisme"
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Département concerné</label>
                            <select
                                required
                                value={formData.department}
                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                            >
                                <option value="">Choisir un département...</option>
                                {departments.map(d => (
                                    <option key={d} value={d}>{d}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Tags (séparés par des virgules)</label>
                            <input
                                type="text"
                                value={formData.tags}
                                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                placeholder="Ex: urgence, pédiatrie, protocole"
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
                        <textarea
                            rows="4"
                            required
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Décrivez brièvement le contenu et l'utilité pédagogique de cette ressource..."
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                        ></textarea>
                    </div>

                    {/* File Upload / Link Input */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            {formData.type === 'link' || formData.type === 'video' ? 'Lien de la ressource' : 'Fichier joint'}
                        </label>

                        {formData.type !== 'document' ? (
                            <div className="relative">
                                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                <input
                                    type="url"
                                    placeholder={formData.type === 'video' ? "Ex: https://youtube.com/watch?v=..." : "Ex: https://example.com/article"}
                                    value={formData.externalLink}
                                    onChange={(e) => setFormData({ ...formData, externalLink: e.target.value })}
                                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                                />
                            </div>
                        ) : (
                            <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors relative cursor-pointer group">
                                <input
                                    type="file"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <Upload className="w-6 h-6" />
                                </div>
                                {formData.file ? (
                                    <div>
                                        <p className="font-semibold text-primary-700">{formData.file.name}</p>
                                        <p className="text-xs text-slate-500 mt-1">{(formData.file.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                ) : (
                                    <div>
                                        <p className="font-medium text-slate-700">Cliquez pour déposer un fichier</p>
                                        <p className="text-sm text-slate-500 mt-1">PDF, DOCX jusqu'à 50MB</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex justify-end">
                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-lg shadow-primary-500/30 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {status === 'submitting' ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    <span>Envoi en cours...</span>
                                </>
                            ) : (
                                'Soumettre pour validation'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SubmitResource;
