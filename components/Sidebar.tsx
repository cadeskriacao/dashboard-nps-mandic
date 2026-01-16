import React from 'react';
import { ViewType } from '../types';
import { LayoutDashboard, GraduationCap, Stethoscope, Activity, PieChart, X } from 'lucide-react';

interface SidebarProps {
  currentView: ViewType;
  onChangeView: (view: ViewType) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: ViewType.GLOBAL, label: 'Visão Global', icon: <LayoutDashboard size={20} /> },
    { id: ViewType.GRAD_ODONTO, label: 'Grad. Odontologia', icon: <GraduationCap size={20} /> },
    { id: ViewType.GRAD_MEDICINA, label: 'Grad. Medicina', icon: <Stethoscope size={20} /> },
    { id: ViewType.POS_ODONTO, label: 'Pós Odontologia', icon: <Activity size={20} /> },
    { id: ViewType.POS_MEDICINA, label: 'Pós Medicina', icon: <PieChart size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 z-20 bg-black bg-opacity-50 transition-opacity lg:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Content */}
      <div className={`fixed top-0 left-0 z-30 h-full w-64 bg-mandic-blue text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-blue-800 flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">NPS</h1>
                <p className="text-blue-200 text-sm">São Leopoldo Mandic</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 text-blue-200 hover:text-white hover:bg-blue-800 rounded-lg transition-colors"
              aria-label="Fechar menu"
            >
                <X size={24} />
            </button>
        </div>
        
        <nav className="mt-6 px-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    onChangeView(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    currentView === item.id
                      ? 'bg-blue-700 text-white shadow-md'
                      : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-blue-800">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-xs">CX</div>
             <div>
                <p className="text-sm font-semibold">Gerência CX</p>
                <p className="text-xs text-blue-300">Resultados 2025.2</p>
             </div>
          </div>
        </div>
      </div>
    </>
  );
};