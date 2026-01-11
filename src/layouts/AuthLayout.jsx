import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white">
            {/* Left Side - Hero/Brand */}
            <div className="md:w-1/2 bg-primary-900 relative overflow-hidden flex flex-col justify-between p-8 md:p-12 text-white">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-800 rounded-full opacity-50 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary-600 rounded-full opacity-30 blur-3xl"></div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <img src="/logo-symbol.png" alt="EAM Logo" className="w-12 h-12 object-contain bg-white rounded-full p-1" />
                        <h1 className="text-2xl font-bold tracking-tight">EAM Biblio</h1>
                    </div>
                    <p className="text-primary-200 text-sm">École des Assistants Médicaux - Université de Lomé</p>
                </div>

                <div className="relative z-10 my-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                        Accédez à l'excellence médicale
                    </h2>
                    <p className="text-lg text-primary-100 max-w-md">
                        Une bibliothèque complète de ressources, mémoires et vidéos pour accompagner votre formation.
                    </p>
                </div>

                <div className="relative z-10 text-sm text-primary-300">
                    &copy; {new Date().getFullYear()} Université de Lomé. Tous droits réservés.
                </div>
            </div>

            {/* Right Side - Form Content */}
            <div className="md:w-1/2 flex items-center justify-center p-6 md:p-12 bg-slate-50">
                <div className="w-full max-w-md">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
