import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Video, Book, GraduationCap, Download, Bookmark, StickyNote, Briefcase } from 'lucide-react';

const ResourceCard = ({ resource }) => {
    // Determine category style based on department or type
    // In strict mode we might map department to color.
    const getCategoryStyle = (dept) => {
        if (!dept) return { bg: 'bg-slate-50', text: 'text-slate-600', iconBg: 'bg-slate-100', iconColor: 'text-slate-500' };

        const lowerDept = dept.toLowerCase();
        if (lowerDept.includes('anesthésie')) return { bg: 'bg-blue-50', text: 'text-blue-700', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' };
        if (lowerDept.includes('ophtalmologie')) return { bg: 'bg-emerald-50', text: 'text-emerald-700', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600' };
        if (lowerDept.includes('santé')) return { bg: 'bg-purple-50', text: 'text-purple-700', iconBg: 'bg-purple-100', iconColor: 'text-purple-600' };
        if (lowerDept.includes('instrumentation')) return { bg: 'bg-orange-50', text: 'text-orange-700', iconBg: 'bg-orange-100', iconColor: 'text-orange-600' };

        return { bg: 'bg-indigo-50', text: 'text-indigo-700', iconBg: 'bg-indigo-100', iconColor: 'text-indigo-600' };
    };

    const getIcon = (type) => {
        switch (type) {
            case 'video': return <Video className="w-8 h-8" />;
            case 'book': return <Book className="w-8 h-8" />;
            case 'thesis': return <GraduationCap className="w-8 h-8" />;
            case 'course': return <StickyNote className="w-8 h-8" />;
            default: return <FileText className="w-8 h-8" />;
        }
    };

    const style = getCategoryStyle(resource.department);

    return (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
            {/* Bookmark absolute top right */}
            <button className="absolute top-4 right-4 text-slate-300 hover:text-primary-600 transition-colors">
                <Bookmark className="w-5 h-5" />
            </button>

            <div className="p-6 flex-1 flex flex-col items-start">

                {/* Icon Box */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${style.iconBg} ${style.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                    {getIcon(resource.type)}
                </div>

                {/* Category Pill */}
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md mb-3 ${style.bg} ${style.text}`}>
                    {resource.department || 'Général'}
                </span>

                {/* Title */}
                <Link to={`/resource/${resource.id}`} className="font-bold text-slate-900 text-lg leading-tight mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors">
                    {resource.title}
                </Link>

                {/* Subtitle/Metadata */}
                <p className="text-slate-500 text-sm mb-1 line-clamp-1">
                    {resource.profiles?.full_name || resource.author || 'Auteur inconnu'}
                </p>
                <p className="text-slate-400 text-xs">
                    {resource.type === 'video' ? 'Vidéo • MP4' : 'Document • PDF'} • {new Date(resource.created_at || resource.date).getFullYear()}
                </p>
            </div>

            {/* Footer Action */}
            <div className="px-6 py-4 border-t border-slate-50 flex items-center justify-between mt-auto">
                <div className="text-xs text-slate-400 font-medium">
                    {/* Size placeholder */}
                    {resource.type === 'video' ? '15 Min' : '2.4 MB'}
                </div>
                <Link to={`/resource/${resource.id}`} className="flex items-center gap-1.5 text-sm font-bold text-slate-600 group-hover:text-primary-600 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Télécharger</span>
                </Link>
            </div>
        </div>
    );
};

export default ResourceCard;
