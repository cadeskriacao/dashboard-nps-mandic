import React, { useState } from 'react';
import { Lock, ArrowRight } from 'lucide-react';

interface LoginScreenProps {
    onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'nps_mandic_2025') {
            onLogin();
        } else {
            setError(true);
            setPassword('');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                <div className="text-center mb-8">
                    <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-900">
                        <Lock size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Acesso Restrito</h1>
                    <p className="text-slate-500">Dashboard de Customer Experience Mandic</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                            Senha de Acesso
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError(false);
                            }}
                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${error
                                ? 'border-red-300 bg-red-50 text-red-900 placeholder-red-400'
                                : 'border-slate-200 bg-slate-50 text-slate-900'
                                }`}
                            placeholder="Digite a senha..."
                            autoFocus
                        />
                        {error && (
                            <p className="mt-2 text-sm text-red-600 flex items-center gap-1 animate-pulse">
                                Senha incorreta. Tente novamente.
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 group"
                    >
                        Entrar
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <p className="text-center text-xs text-slate-400 mt-8">
                    © 2025 São Leopoldo Mandic
                </p>
            </div>
        </div>
    );
};
