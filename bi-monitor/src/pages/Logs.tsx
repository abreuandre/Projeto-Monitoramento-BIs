// ============================================
// PÁGINA LOGS DE EXECUÇÃO
// ============================================
import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  FileText,
  Filter
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Select } from '../components/ui/Select';
import { formatDateWithSeconds } from '../utils/dateUtils';
import { LOG_FILTER_OPTIONS } from '../utils/constants';
import type { LogEntry, LogFilterType } from '../types';

/**
 * Props do componente Logs
 */
interface LogsProps {
  logs: LogEntry[]; // Array de logs para exibir
}

/**
 * Componente Logs - Exibe histórico de execuções com filtros
 */
export const Logs: React.FC<LogsProps> = ({ logs }) => {
  // Estado para o filtro ativo
  const [filter, setFilter] = useState<LogFilterType>('all');

  /**
   * Filtra os logs baseado no filtro selecionado
   */
  const filteredLogs = logs.filter(log => 
    filter === 'all' || log.type === filter
  );

  /**
   * Retorna o ícone apropriado baseado no tipo do log
   */
  const getLogIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'error':
        return <XCircle size={16} className="text-red-500" />;
      case 'warning':
        return <AlertTriangle size={16} className="text-yellow-500" />;
      case 'info':
      default:
        return <Clock size={16} className="text-blue-500" />;
    }
  };

  /**
   * Retorna a cor de fundo baseada no tipo do log
   */
  const getLogBackground = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-l-4 border-l-green-500';
      case 'error':
        return 'bg-red-50 border-l-4 border-l-red-500';
      case 'warning':
        return 'bg-yellow-50 border-l-4 border-l-yellow-500';
      case 'info':
      default:
        return 'bg-blue-50 border-l-4 border-l-blue-500';
    }
  };

  /**
   * Conta logs por tipo para estatísticas
   */
  const getLogStats = () => {
    return {
      total: logs.length,
      success: logs.filter(log => log.type === 'success').length,
      error: logs.filter(log => log.type === 'error').length,
      warning: logs.filter(log => log.type === 'warning').length,
      info: logs.filter(log => log.type === 'info').length
    };
  };

  const stats = getLogStats();

  return (
    <div className="space-y-6">
      {/* Header da página com filtro */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Logs de Execução</h1>
          <p className="text-gray-500">
            {filteredLogs.length} de {logs.length} registros
          </p>
        </div>
        
        {/* Filtro de logs */}
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-gray-400" />
          <Select
            label=""
            value={filter}
            onChange={(value) => setFilter(value as LogFilterType)}
            options={LOG_FILTER_OPTIONS}
          />
        </div>
      </div>

      {/* Estatísticas dos logs */}
      {logs.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card padding className="text-center">
            <div className="text-lg font-semibold text-gray-900">{stats.total}</div>
            <div className="text-xs text-gray-500">Total</div>
          </Card>
          
          <Card padding className="text-center">
            <div className="text-lg font-semibold text-green-600">{stats.success}</div>
            <div className="text-xs text-gray-500">Sucessos</div>
          </Card>
          
          <Card padding className="text-center">
            <div className="text-lg font-semibold text-red-600">{stats.error}</div>
            <div className="text-xs text-gray-500">Erros</div>
          </Card>
          
          <Card padding className="text-center">
            <div className="text-lg font-semibold text-yellow-600">{stats.warning}</div>
            <div className="text-xs text-gray-500">Avisos</div>
          </Card>
          
          <Card padding className="text-center">
            <div className="text-lg font-semibold text-blue-600">{stats.info}</div>
            <div className="text-xs text-gray-500">Informações</div>
          </Card>
        </div>
      )}

      {/* Lista de logs */}
      <Card>
        <div className="divide-y divide-gray-200">
          {filteredLogs.map((log) => (
            <div 
              key={log.id} 
              className={`p-6 ${getLogBackground(log.type)}`}
            >
              <div className="flex items-start gap-3">
                {/* Ícone do tipo de log */}
                {getLogIcon(log.type)}
                
                <div className="flex-1 min-w-0">
                  {/* Header do log: Nome do BI e timestamp */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="text-sm font-medium text-gray-900">
                      {log.biName}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {formatDateWithSeconds(log.timestamp)}
                    </span>
                  </div>
                  
                  {/* Mensagem principal do log */}
                  <p className="mt-1 text-sm text-gray-600">
                    {log.message}
                  </p>
                  
                  {/* Duração (se disponível) */}
                  {log.duration && (
                    <p className="mt-1 text-xs text-gray-500">
                      ⏱️ Duração: {log.duration} minutos
                    </p>
                  )}
                  
                  {/* Detalhes do erro (se for erro) */}
                  {log.errorDetails && (
                    <div className="mt-3 p-3 bg-red-100 rounded-lg border border-red-200">
                      <p className="text-xs font-medium text-red-800 mb-1">
                        Detalhes técnicos:
                      </p>
                      <p className="text-xs text-red-700 font-mono break-all">
                        {log.errorDetails}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mensagem quando não há logs */}
        {filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum log encontrado
            </h3>
            <p className="text-gray-500">
              {filter === 'all' 
                ? 'Nenhuma execução foi registrada ainda' 
                : `Nenhum log do tipo "${LOG_FILTER_OPTIONS.find(opt => opt.value === filter)?.label}" encontrado`
              }
            </p>
          </div>
        )}
      </Card>

      {/* Informações sobre os logs */}
      {logs.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <div className="p-4">
            <h3 className="text-sm font-medium text-blue-800 mb-2">
              📋 Sobre os logs:
            </h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• <strong>Sucesso:</strong> Execução concluída sem problemas</li>
              <li>• <strong>Erro:</strong> Falha na execução (problemas de rede, script, etc.)</li>
              <li>• <strong>Aviso:</strong> Execução com alertas ou problemas menores</li>
              <li>• <strong>Informação:</strong> Eventos gerais do sistema (cadastros, atualizações)</li>
            </ul>
          </div>
        </Card>
      )}
    </div>
  );
};