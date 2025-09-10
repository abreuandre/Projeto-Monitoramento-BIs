// ============================================
// COMPONENTE SIDEBAR - NAVEGAÇÃO LATERAL
// ============================================
import React from 'react';
import { Monitor, Plus, List, FileText, LucideIcon } from 'lucide-react';

/**
 * Interface para os itens de navegação
 */
interface NavigationItem {
  id: string;
  name: string;
  icon: LucideIcon;
}

/**
 * Props do componente Sidebar
 */
interface SidebarProps {
  activeTab: string; // Tab atualmente ativa
  onTabChange: (tabId: string) => void; // Função para mudar de tab
}

/**
 * Array com todos os itens de navegação
 */
const navigationItems: NavigationItem[] = [
  { id: 'dashboard', name: 'Dashboard', icon: Monitor },
  { id: 'register', name: 'Cadastrar BI', icon: Plus },
  { id: 'list', name: 'Lista de BIs', icon: List },
  { id: 'logs', name: 'Logs', icon: FileText }
];

/**
 * Componente Sidebar - Navegação lateral do sistema
 */
export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 min-h-screen">
      {/* Header do sidebar */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">BI Monitor</h1>
        <p className="text-sm text-gray-500">Sistema de Monitoramento</p>
      </div>
      
      {/* Menu de navegação */}
      <nav className="px-3 py-6">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2 text-sm font-medium 
                    rounded-lg transition-all duration-200
                    ${isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                >
                  <Icon 
                    size={18} 
                    className={isActive ? 'text-blue-600' : 'text-gray-400'} 
                  />
                  {item.name}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Footer do sidebar com informações adicionais */}
      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          <p>Versão 1.0.0</p>
          <p>Desenvolvido com React + TypeScript</p>
        </div>
      </div>
    </div>
  );
};