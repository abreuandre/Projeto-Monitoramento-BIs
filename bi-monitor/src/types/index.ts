// ============================================
// DEFINIÇÕES DE TIPOS DO SISTEMA
// ============================================
// Este arquivo contém todas as interfaces e tipos utilizados no sistema

/**
 * Interface que define a estrutura de um BI no sistema
 */
export interface BiItem {
    id: string; // Identificador único do BI
    name: string; // Nome do relatório/dashboard
    sector: string; // Setor da empresa (Comercial, Financeiro, etc.)
    robot: string; // Nome do script/robô que executa o BI
    description: string; // Descrição detalhada do que o BI faz
    status: 'active' | 'inactive'; // Status do cadastro (ativo/inativo)
    lastExecution?: Date; // Data da última execução
    nextExecution?: Date; // Data da próxima execução programada
    duration?: number; // Duração da última execução em minutos
    currentStatus: 'running' | 'success' | 'error' | 'idle'; // Status atual da execução
    updatedToday: boolean; // Se foi atualizado hoje
  }
  
  /**
   * Interface que define a estrutura de uma entrada no log
   */
  export interface LogEntry {
    id: string; // Identificador único do log
    biId: string; // ID do BI relacionado a este log
    biName: string; // Nome do BI para facilitar visualização
    timestamp: Date; // Data e hora do evento
    type: 'success' | 'error' | 'warning' | 'info'; // Tipo do log
    message: string; // Mensagem principal do log
    duration?: number; // Duração da execução (se aplicável)
    errorDetails?: string; // Detalhes técnicos do erro (se for erro)
  }
  
  /**
   * Tipos para os diferentes status visuais dos badges
   */
  export type StatusType = 'running' | 'success' | 'error' | 'idle' | 'active' | 'inactive';
  
  /**
   * Tipos para filtros de log
   */
  export type LogFilterType = 'all' | 'success' | 'error' | 'warning' | 'info';
  
  /**
   * Interface para configuração de status (cores, ícones, texto)
   */
  export interface StatusConfig {
    color: string;
    text: string;
  }