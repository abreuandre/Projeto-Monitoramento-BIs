// ============================================
// SERVIÇO DE BIS - DADOS MOCK E OPERAÇÕES
// ============================================
import type { BiItem } from '../types';
import { ERROR_MESSAGES, SUCCESS_MESSAGES, TIME_CONFIGS } from '../utils/constants';

/**
 * Dados mock iniciais para demonstração
 */
export const mockBis: BiItem[] = [
  {
    id: '1',
    name: 'Relatório Vendas',
    sector: 'Comercial',
    robot: 'sales_robot.py',
    description: 'Relatório diário de vendas com dados de CRM',
    status: 'active',
    lastExecution: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
    nextExecution: new Date(Date.now() + 22 * 60 * 60 * 1000), // 22 horas no futuro
    duration: 45,
    currentStatus: 'success',
    updatedToday: true
  },
  {
    id: '2',
    name: 'Dashboard Financeiro',
    sector: 'Financeiro',
    robot: 'finance_automation.js',
    description: 'Consolidação de dados financeiros mensais',
    status: 'active',
    lastExecution: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 horas atrás
    nextExecution: new Date(Date.now() + 18 * 60 * 60 * 1000), // 18 horas no futuro
    duration: 120,
    currentStatus: 'error',
    updatedToday: false
  },
  {
    id: '3',
    name: 'Controle de Estoque',
    sector: 'Logística',
    robot: 'inventory_checker.py',
    description: 'Monitoramento automático de níveis de estoque',
    status: 'inactive',
    lastExecution: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 dia atrás
    duration: 30,
    currentStatus: 'idle',
    updatedToday: false
  }
];

/**
 * Classe BiService - Gerencia operações relacionadas aos BIs
 */
export class BiService {
  /**
   * Simula execução de um robô/script
   * @param bi - BI a ser executado
   * @returns Promise com resultado da execução
   */
  static async executeRobot(bi: BiItem): Promise<{
    success: boolean;
    duration?: number;
    errorMessage?: string;
    errorDetails?: string;
  }> {
    // Simula tempo de execução
    await new Promise(resolve => setTimeout(resolve, TIME_CONFIGS.SIMULATION_DELAY));
    
    // Simula taxa de sucesso (70% de sucesso)
    const isSuccess = Math.random() < TIME_CONFIGS.SUCCESS_RATE;
    
    if (isSuccess) {
      // Execução bem-sucedida
      const duration = Math.floor(Math.random() * 120) + 30; // 30-150 minutos
      return {
        success: true,
        duration
      };
    } else {
      // Execução com erro
      const errors = Object.values(ERROR_MESSAGES);
      const randomError = errors[Math.floor(Math.random() * errors.length)];
      
      return {
        success: false,
        errorMessage: `Falha na execução de "${bi.name}"`,
        errorDetails: randomError
      };
    }
  }

  /**
   * Gera próxima data de execução baseada em um cronograma simulado
   * @param bi - BI para calcular próxima execução
   * @returns Nova data de execução
   */
  static generateNextExecution(bi: BiItem): Date {
    const now = new Date();
    
    // Simula diferentes cronogramas baseados no setor
    switch (bi.sector.toLowerCase()) {
      case 'comercial':
        // Executa diariamente às 8h
        return new Date(now.getTime() + 24 * 60 * 60 * 1000);
      
      case 'financeiro':
        // Executa semanalmente
        return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      
      case 'logística':
        // Executa a cada 12 horas
        return new Date(now.getTime() + 12 * 60 * 60 * 1000);
      
      default:
        // Padrão: executa diariamente
        return new Date(now.getTime() + 24 * 60 * 60 * 1000);
    }
  }

  /**
   * Valida se um BI pode ser executado
   * @param bi - BI a ser validado
   * @returns true se pode ser executado, false caso contrário
   */
  static canExecute(bi: BiItem): boolean {
    return bi.status === 'active' && bi.currentStatus !== 'running';
  }

  /**
   * Gera ID único para novo BI
   * @returns String com ID único
   */
  static generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Valida dados de um BI
   * @param biData - Dados do BI para validar
   * @returns Objeto com resultado da validação
   */
  static validateBi(biData: Partial<BiItem>): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (!biData.name?.trim()) {
      errors.push('Nome do BI é obrigatório');
    }

    if (!biData.sector?.trim()) {
      errors.push('Setor é obrigatório');
    }

    if (!biData.robot?.trim()) {
      errors.push('Nome do robô/script é obrigatório');
    }

    // Valida extensão do arquivo de robô
    if (biData.robot && !biData.robot.includes('.')) {
      errors.push('Nome do robô deve incluir extensão do arquivo (.py, .js, etc.)');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Simula diferentes tipos de erro que podem ocorrer
   * @returns Objeto com tipo de erro e detalhes
   */
  static generateRandomError(): {
    type: 'network' | 'database' | 'script' | 'permission' | 'memory';
    message: string;
    details: string;
  } {
    const errorTypes = [
      {
        type: 'network' as const,
        message: 'Erro de conectividade',
        details: ERROR_MESSAGES.NETWORK_ERROR
      },
      {
        type: 'database' as const,
        message: 'Problema no banco de dados',
        details: ERROR_MESSAGES.DATABASE_ERROR
      },
      {
        type: 'script' as const,
        message: 'Erro no script',
        details: ERROR_MESSAGES.SCRIPT_ERROR
      },
      {
        type: 'permission' as const,
        message: 'Erro de permissão',
        details: ERROR_MESSAGES.PERMISSION_ERROR
      },
      {
        type: 'memory' as const,
        message: 'Problema de memória',
        details: ERROR_MESSAGES.MEMORY_ERROR
      }
    ];

    return errorTypes[Math.floor(Math.random() * errorTypes.length)];
  }
}