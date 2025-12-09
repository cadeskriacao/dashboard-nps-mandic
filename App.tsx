import React, { useState } from 'react';
import { ViewType } from './types';
import { DASHBOARD_DATA } from './data';
import { Sidebar } from './components/Sidebar';
import { StatsCard } from './components/StatsCard';
import { Menu, Lightbulb } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';

// Lazy loading heavy components
const ChartSection = React.lazy(() => import('./components/ChartSection').then(module => ({ default: module.ChartSection })));
const FeedbackSection = React.lazy(() => import('./components/FeedbackSection').then(module => ({ default: module.FeedbackSection })));
const ActionPlanSection = React.lazy(() => import('./components/ActionPlanSection').then(module => ({ default: module.ActionPlanSection })));

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<ViewType>(ViewType.GLOBAL);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const currentData = DASHBOARD_DATA[currentView];

    if (!isAuthenticated) {
        return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
    }

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
            <Sidebar
                currentView={currentView}
                onChangeView={setCurrentView}
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
            />

            <div className="flex-1 lg:ml-64 transition-all duration-300 w-full">
                {/* Header */}
                <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 -ml-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
                            aria-label="Abrir menu"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="flex-1">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 leading-tight">{currentData.title}</h2>
                            <p className="text-xs sm:text-sm text-slate-500">Ciclo de Avaliação 2025.2</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 self-end sm:self-auto">
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] sm:text-xs font-bold rounded-full border border-blue-100 uppercase tracking-wider">
                            Resultados Finais
                        </span>
                    </div>
                </header>

                {/* Content */}
                <main className="p-4 sm:p-6 max-w-7xl mx-auto">

                    {/* Highlights Banner */}
                    {currentData.highlights.length > 0 && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700 mt-1 flex-shrink-0">
                                    <Lightbulb size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-yellow-900 mb-2 text-sm sm:text-base">Highlights</h3>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 list-disc pl-4 text-xs sm:text-sm text-yellow-800">
                                        {currentData.highlights.map((h, i) => (
                                            <li key={i}>{h}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* KPIs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
                        {currentData.kpis.map((kpi, index) => (
                            <StatsCard key={index} kpi={kpi} />
                        ))}
                    </div>

                    {/* Charts */}
                    {/* Charts */}
                    <React.Suspense fallback={<div className="h-64 flex items-center justify-center text-slate-400">Carregando gráficos...</div>}>
                        <ChartSection data={currentData} />
                    </React.Suspense>

                    {/* Qualitative Feedback */}
                    <React.Suspense fallback={<div className="h-32 flex items-center justify-center text-slate-400">Carregando feedbacks...</div>}>
                        <FeedbackSection data={currentData} />
                    </React.Suspense>

                    {/* Action Plans */}
                    <React.Suspense fallback={<div className="h-32 flex items-center justify-center text-slate-400">Carregando planos de ação...</div>}>
                        <ActionPlanSection data={currentData} />
                    </React.Suspense>

                    <div className="text-center text-slate-400 text-xs py-8 border-t border-slate-200 mt-8">
                        © 2025 São Leopoldo Mandic - Gerência de Customer Experience
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;