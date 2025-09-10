// ============================================
// COMPONENTE LAYOUT PRINCIPAL
// ============================================
import React from 'react';
import { Sidebar } from './Sidebar';

/**
 * Props do componente Layout
 */
interface LayoutProps {
  children: React.ReactNode; // Conteúdo da página atual
  activeTab: string; // Tab atualmente ativa
  onTabChange: (tabId: string) => void; // Função para mudar de tab
}

/**
 * Componente Layout - Estrutura principal da aplicação
 * Combina Sidebar + Área de conteúdo principal
 */
export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeTab, 
  onTabChange 
}) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar de navegação */}
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={onTabChange} 
      />
      
      {/* Área de conteúdo principal */}
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};