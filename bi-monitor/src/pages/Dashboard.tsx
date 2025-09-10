// ============================================
// PÁGINA DASHBOARD - MONITORAMENTO EM TEMPO REAL
// ============================================
import React from 'react';
import { 
  Play, 
  Square, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  Building2, 
  Bot,
  Monitor
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/common/StatusBadge';
import { formatDate, formatDuration } from '../utils/dateUtils';
import type { BiItem } from '../types';

/**
 * Props do componente Dashboard
 */
interface DashboardProps {
  bis: BiItem[]; // Lista de BIs para monitorar
  onAction: (id: string, action: string) => void; // Função para executar ações (start, stop, retry)
}

/**
 * Componente Dashboard - Tela principal de monitoramento
 * Mostra cards com informações em tempo real de cada BI
 */
export const Dashboard: React.FC<DashboardProps> = ({ bis, onAction }) => {
  return (
    <div className="space-y-6">
      {/* Header da página */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard de Monitoramento
        </h1>
        <div className="text-sm text-gray-500">
          Última atualização: {formatDate(new Date())}
        </div>
      </div>

      {/* Grid de cards dos BIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bis.map((bi) => (
          <Card key={bi.id} padding className="space-y-4">
            {/* Header do card com nome e status */}
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {bi.name}
                </h3>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <Building2 size={14} />
                  {bi.sector}
                </p>
              </div>
              <StatusBadge status={bi.currentStatus} />
            </div>

            {/* Informações detalhadas do BI */}
            <div className="space-y-2 text-sm">
              {/* Nome do robô/script */}
              <div className="flex items-center gap-2">
                <Bot size={14} className="text-gray-400" />
                <span className="text-gray-600">{bi.robot}</span>
              </div>
              
              {/* Última execução */}
              {bi.lastExecution && (
                <div className="text-gray-600">
                  <strong>Última execução:</strong> {formatDate(bi.lastExecution)}
                </div>
              )}
              
              {/* Próxima execução programada */}
              {bi.nextExecution && (
                <div className="text-gray-600">
                  <strong>Próxima execução:</strong> {formatDate(bi.nextExecution)}
                </div>
              )}
              
              {/* Duração da última execução */}
              {bi.duration && (
                <div className="text-gray-600">
                  <strong>Duração:</strong> {formatDuration(bi.duration)}
                </div>
              )}
              
              {/* Indicador se foi atualizado hoje */}
              <div className="flex items-center gap-2">
                <span className="text-gray-600">
                  <strong>Atualizado hoje:</strong>
                </span>
                {bi.updatedToday ? (
                  <CheckCircle size={16} className="text-green-500" />
                ) : (
                  <XCircle size={16} className="text-red-500" />
                )}
              </div>
            </div>

            {/* Botões de ação - só aparecem se o BI estiver ativo */}
            {bi.status === 'active' && (
              <div className="flex gap-2 pt-2">
                {/* Botão Iniciar */}
                <Button 
                  size="sm" 
                  variant="success"
                  onClick={() => onAction(bi.id, 'start')}
                  disabled={bi.currentStatus === 'running'}
                >
                  <Play size={14} />
                  Iniciar
                </Button>
                
                {/* Botão Parar */}
                <Button 
                  size="sm" 
                  variant="danger"
                  onClick={() => onAction(bi.id, 'stop')}
                  disabled={bi.currentStatus !== 'running'}
                >
                  <Square size={14} />
                  Parar
                </Button>
                
                {/* Botão Tentar Novamente */}
                <Button 
                  size="sm" 
                  variant="secondary"
                  onClick={() => onAction(bi.id, 'retry')}
                  disabled={bi.currentStatus === 'running'}
                >
                  <RotateCcw size={14} />
                  Tentar novamente
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Mensagem quando não há BIs cadastrados */}
      {bis.length === 0 && (
        <div className="text-center py-12">
          <Monitor size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nenhum BI cadastrado
          </h3>
          <p className="text-gray-500">
            Cadastre seu primeiro BI para começar o monitoramento
          </p>
        </div>
      )}
    </div>
  );
};