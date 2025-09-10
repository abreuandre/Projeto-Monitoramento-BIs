// ============================================
// SERVIÇO DE LOGS - GERENCIAMENTO DE LOGS
// ============================================
import type { LogEntry, BiItem } from '../types';
import { SUCCESS_MESSAGES } from '../utils/constants';

/**
 * Dados mock iniciais de logs para demonstração
 */
export const mockLogs: LogEntry[] = [
  {
    id: '1',
    biId: '1',
    biName: 'Relatório Vendas',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
    type: 'success',
    message: 'Execução concluída com sucesso',
    duration: 45
  },
  {
    id: '2',
    biId: '2',
    biName: 'Dashboard Financeiro',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 horas atrás
    type: 'error',
    message: 'Falha na conexão com banco de dados',
    errorDetails: 'Connection timeout after 30 seconds'
  },
  {
    id: '3',
    biId: '1',
    biName: 'Relatório Vendas',
    timestamp: new Date(Date.now() - 26 * 60 * 60 * 1000), // 26 horas atrás
    type: 'success',
    message: 'Execução concluída com sucesso',
    duration: 42
  },
  {
    id: '4',
    biId: '3',
    biName: 'Controle de Estoque',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 dia atrás
    type: 'warning',
    message: 'Execução concluída com alertas',
    duration: 30,
    errorDetails: 'Alguns dados não foram encontrados, usando valores padrão'
  }
];

/**
 * Classe LogService - Gerencia operações de log
 */
export class LogService {
  /**
   * Cria um log de sucesso
   * @param bi - BI que foi executado com sucesso
   * @param duration - Duração da execução em minutos
   * @returns Nova entrada de log
   */
  static createSuccessLog(bi: BiItem, duration: number): LogEntry {
    return {
      id: this.generateLogId(),
      biId: bi.id,
      biName: bi.name,
      timestamp: new Date(),
      type: 'success',
      message: SUCCESS_MESSAGES.EXECUTION_SUCCESS,
      duration
    };
  }

  /**
   * Cria um log de erro
   * @param bi - BI que falhou na execução
   * @param errorMessage - Mensagem principal do erro
   * @param errorDetails - Detalhes técnicos do erro
   * @returns Nova entrada de log
   */
  static createErrorLog(
    bi: BiItem, 
    errorMessage: string, 
    errorDetails?: string
  ): LogEntry {
    return {
      id: this.generateLogId(),
      biId: bi.id,
      biName: bi.name,
      timestamp: new Date(),
      type: 'error',
      message: errorMessage,
      errorDetails
    };
  }

  /**
   * Cria um log de aviso
   * @param bi - BI relacionado ao aviso
   * @param message - Mensagem do aviso
   * @param details - Detalhes do aviso
   * @returns Nova entrada de log
   */
  static createWarningLog(
    bi: BiItem, 
    message: string, 
    details?: string
  ): LogEntry {
    return {
      id: this.generateLogId(),
      biId: bi.id,
      biName: bi.name,
      timestamp: new Date(),
      type: 'warning',
      message,
      errorDetails: details
    };
  }

  /**
   * Cria um log informativo
   * @param bi - BI relacionado (opcional)
   * @param message - Mensagem informativa
   * @returns Nova entrada de log
   */
  static createInfoLog(message: string, bi?: BiItem): LogEntry {
    return {
      id: this.generateLogId(),
      biId: bi?.id || '',
      biName: bi?.name || 'Sistema',
      timestamp: new Date(),
      type: 'info',
      message
    };
  }

  /**
   * Cria log para cadastro de novo BI
   * @param bi - BI que foi cadastrado
   * @returns Nova entrada de log
   */
  static createBiRegistrationLog(bi: BiItem): LogEntry {
    return this.createInfoLog(`BI "${bi.name}" cadastrado com sucesso`, bi);
  }

  /**
   * Cria log para mudança de status de BI
   * @param bi - BI que teve status alterado
   * @param oldStatus - Status anterior
   * @param newStatus - Novo status
   * @returns Nova entrada de log
   */
  static createStatusChangeLog(
    bi: BiItem, 
    oldStatus: string, 
    newStatus: string
  ): LogEntry {
    const message = `Status do BI "${bi.name}" alterado de ${oldStatus} para ${newStatus}`;
    return this.createInfoLog(message, bi);
  }

  /**
   * Filtra logs por tipo
   * @param logs - Array de logs para filtrar
   * @param type - Tipo de log a filtrar
   * @returns Array de logs filtrados
   */
  static filterLogsByType(
    logs: LogEntry[], 
    type: 'success' | 'error' | 'warning' | 'info'
  ): LogEntry[] {
    return logs.filter(log => log.type === type);
  }

  /**
   * Filtra logs por BI
   * @param logs - Array de logs para filtrar
   * @param biId - ID do BI
   * @returns Array de logs do BI específico
   */
  static filterLogsByBi(logs: LogEntry[], biId: string): LogEntry[] {
    return logs.filter(log => log.biId === biId);
  }

  /**
   * Filtra logs por período
   * @param logs - Array de logs para filtrar
   * @param startDate - Data inicial
   * @param endDate - Data final
   * @returns Array de logs no período
   */
  static filterLogsByDateRange(
    logs: LogEntry[], 
    startDate: Date, 
    endDate: Date
  ): LogEntry[] {
    return logs.filter(log => 
      log.timestamp >= startDate && log.timestamp <= endDate
    );
  }

  /**
   * Retorna logs das últimas 24 horas
   * @param logs - Array de logs
   * @returns Array de logs recentes
   */
  static getRecentLogs(logs: LogEntry[]): LogEntry[] {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return this.filterLogsByDateRange(logs, oneDayAgo, new Date());
  }

  /**
   * Gera estatísticas dos logs
   * @param logs - Array de logs para analisar
   * @returns Objeto com estatísticas
   */
  static getLogStatistics(logs: LogEntry[]) {
    const total = logs.length;
    const success = logs.filter(log => log.type === 'success').length;
    const error = logs.filter(log => log.type === 'error').length;
    const warning = logs.filter(log => log.type === 'warning').length;
    const info = logs.filter(log => log.type === 'info').length;

    const successRate = total > 0 ? (success / total * 100).toFixed(1) : '0';

    return {
      total,
      success,
      error,
      warning,
      info,
      successRate: parseFloat(successRate)
    };
  }

  /**
   * Gera ID único para log
   * @returns String com ID único
   */
  private static generateLogId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Ordena logs por timestamp (mais recente primeiro)
   * @param logs - Array de logs para ordenar
   * @returns Array de logs ordenados
   */
  static sortLogsByTimestamp(logs: LogEntry[]): LogEntry[] {
    return [...logs].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }
}