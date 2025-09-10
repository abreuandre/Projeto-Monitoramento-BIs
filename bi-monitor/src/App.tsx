// ============================================
// COMPONENTE PRINCIPAL DA APLICAÇÃO
// ============================================
import React, { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { BiRegistration } from './pages/BiRegistration';
import { BiList } from './pages/BiList';
import { Logs } from './pages/Logs';
import { useBiMonitor } from './hooks/useBiMonitor';

/**
 * Tipo para as abas/páginas disponíveis
 */
type TabType = 'dashboard' | 'register' | 'list' | 'logs';

/**
 * Componente principal da aplicação
 * Gerencia navegação entre páginas e integra todos os componentes
 */
const App: React.FC = () => {
  // Estado para controlar qual aba está ativa
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  
  // Hook personalizado que gerencia todo o estado dos BIs e logs
  const {
    bis,
    logs,
    loading,
    addBi,
    toggleBiStatus,
    executeBiAction,
    getActiveBisCount,
    getSuccessfulExecutionsToday,
    getErrorCount
  } = useBiMonitor();

  /**
   * Função para renderizar o conteúdo da página baseado na aba ativa
   */
  const renderPageContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            bis={bis.filter(bi => bi.status === 'active')} // Mostrar apenas BIs ativos
            onAction={executeBiAction}
          />
        );
        
      case 'register':
        return (
          <BiRegistration 
            onAddBi={addBi}
          />
        );
        
      case 'list':
        return (
          <BiList 
            bis={bis} // Mostrar todos os BIs (ativos e inativos)
            onToggleStatus={toggleBiStatus}
          />
        );
        
      case 'logs':
        return (
          <Logs 
            logs={logs}
          />
        );
        
      default:
        return <Dashboard bis={bis} onAction={executeBiAction} />;
    }
  };

  return (
    <div className="App">
      {/* Layout principal com sidebar e área de conteúdo */}
      <Layout
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        {/* Indicador de carregamento global (se necessário) */}
        {loading && (
          <div className="fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
            <div className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              Processando...
            </div>
          </div>
        )}
        
        {/* Conteúdo da página atual */}
        {renderPageContent()}
      </Layout>

      {/* Informações de debug (apenas em desenvolvimento) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 left-4 bg-gray-800 text-white p-3 rounded-lg text-xs opacity-75">
          <div>BIs Ativos: {getActiveBisCount()}</div>
          <div>Sucessos Hoje: {getSuccessfulExecutionsToday()}</div>
          <div>Erros: {getErrorCount()}</div>
          <div>Total Logs: {logs.length}</div>
        </div>
      )}
    </div>
  );
};

export default App;