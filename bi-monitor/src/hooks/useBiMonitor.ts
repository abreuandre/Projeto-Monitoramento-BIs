// ============================================
// HOOK PERSONALIZADO PARA GERENCIAMENTO DE BIS
// ============================================
import { useState, useCallback, useEffect } from 'react';
import type { BiItem, LogEntry } from '../types';
import { BiService, mockBis } from '../services/biService';
import { LogService, mockLogs } from '../services/logService';
import { isToday } from '../utils/dateUtils';
import { TIME_CONFIGS } from '../utils/constants';

/**
 * Interface de retorno do hook
 */
interface UseBiMonitorReturn {
  // Estados
  bis: BiItem[];
  logs: LogEntry[];
  loading: boolean;
  
  // Ações para BIs
  addBi: (biData: Omit<BiItem, 'id'>) => void;
  toggleBiStatus: (biId: string) => void;
  executeBiAction: (biId: string, action: 'start' | 'stop' | 'retry') => void;
  
  // Estatísticas
  getActiveBisCount: () => number;
  getSuccessfulExecutionsToday: () => number;
  getErrorCount: () => number;
}

/**
 * Hook personalizado para gerenciamento completo do sistema de BIs
 * Centraliza toda a lógica de estado e operações
 */
export const useBiMonitor = (): UseBiMonitorReturn => {
  // Estados principais
  const [bis, setBis] = useState<BiItem[]>(mockBis);
  const [logs, setLogs] = useState<LogEntry[]>(mockLogs);
  const [loading, setLoading] = useState(false);

  /**
   * Adiciona um novo BI ao sistema
   */
  const addBi = useCallback((biData: Omit<BiItem, 'id'>) => {
    const newBi: BiItem = {
      ...biData,
      id: BiService.generateId()
    };

    setBis(prevBis => [...prevBis, newBi]);
    
    // Adicionar log de cadastro
    const registrationLog = LogService.createBiRegistrationLog(newBi);
    setLogs(prevLogs => [registrationLog, ...prevLogs]);
  }, []);

  /**
   * Alterna status de ativo/inativo de um BI
   */
  const toggleBiStatus = useCallback((biId: string) => {
    setBis(prevBis => 
      prevBis.map(bi => {
        if (bi.id === biId) {
          const oldStatus = bi.status;
          const newStatus = bi.status === 'active' ? 'inactive' : 'active';
          
          // Criar log da mudança de status
          const statusLog = LogService.createStatusChangeLog(bi, oldStatus, newStatus);
          setLogs(prevLogs => [statusLog, ...prevLogs]);
          
          return { 
            ...bi, 
            status: newStatus,
            // Se desativado, colocar como idle
            currentStatus: newStatus === 'inactive' ? 'idle' : bi.currentStatus
          };
        }
        return bi;
      })
    );
  }, []);

  /**
   * Executa ações nos BIs (start, stop, retry)
   */
  const executeBiAction = useCallback(async (
    biId: string, 
    action: 'start' | 'stop' | 'retry'
  ) => {
    const bi = bis.find(b => b.id === biId);
    if (!bi) return;

    // Validar se BI pode ser executado
    if (action !== 'stop' && !BiService.canExecute(bi)) {
      const warningLog = LogService.createWarningLog(
        bi, 
        'Tentativa de execução em BI inativo ou já em execução'
      );
      setLogs(prevLogs => [warningLog, ...prevLogs]);
      return;
    }

    // Atualizar status imediato baseado na ação
    setBis(prevBis => 
      prevBis.map(b => {
        if (b.id === biId) {
          switch (action) {
            case 'start':
            case 'retry':
              return { ...b, currentStatus: 'running' as const };
            case 'stop':
              return { ...b, currentStatus: 'idle' as const };
            default:
              return b;
          }
        }
        return b;
      })
    );

    // Para ação de parar, apenas criar log e retornar
    if (action === 'stop') {
      const stopLog = LogService.createInfoLog(`Execução de "${bi.name}" interrompida manualmente`, bi);
      setLogs(prevLogs => [stopLog, ...prevLogs]);
      return;
    }

    // Para start e retry, simular execução
    setLoading(true);
    
    try {
      const result = await BiService.executeRobot(bi);
      
      setBis(prevBis => 
        prevBis.map(b => {
          if (b.id === biId) {
            const updatedBi = {
              ...b,
              currentStatus: result.success ? 'success' as const : 'error' as const,
              lastExecution: new Date(),
              nextExecution: BiService.generateNextExecution(b),
              updatedToday: result.success && isToday(new Date())
            };

            // Adicionar duração se execução foi bem-sucedida
            if (result.success && result.duration) {
              updatedBi.duration = result.duration;
            }

            return updatedBi;
          }
          return b;
        })
      );

      // Criar log baseado no resultado
      const executionLog = result.success
        ? LogService.createSuccessLog(bi, result.duration || 0)
        : LogService.createErrorLog(bi, result.errorMessage || 'Erro desconhecido', result.errorDetails);
      
      setLogs(prevLogs => [executionLog, ...prevLogs]);

    } catch (error) {
      // Tratar erro inesperado
      setBis(prevBis => 
        prevBis.map(b => 
          b.id === biId ? { ...b, currentStatus: 'error' as const } : b
        )
      );

      const errorLog = LogService.createErrorLog(
        bi, 
        'Erro inesperado na execução', 
        error instanceof Error ? error.message : 'Erro desconhecido'
      );
      setLogs(prevLogs => [errorLog, ...prevLogs]);
    } finally {
      setLoading(false);
    }
  }, [bis]);

  /**
   * Retorna quantidade de BIs ativos
   */
  const getActiveBisCount = useCallback(() => {
    return bis.filter(bi => bi.status === 'active').length;
  }, [bis]);

  /**
   * Retorna quantidade de execuções bem-sucedidas hoje
   */
  const getSuccessfulExecutionsToday = useCallback(() => {
    return bis.filter(bi => bi.updatedToday && bi.currentStatus === 'success').length;
  }, [bis]);

  /**
   * Retorna quantidade de BIs com erro
   */
  const getErrorCount = useCallback(() => {
    return bis.filter(bi => bi.currentStatus === 'error').length;
  }, [bis]);

  /**
   * Effect para simular atualizações automáticas (opcional)
   * Em um sistema real, isso seria substituído por WebSockets ou polling de API
   */
  useEffect(() => {
    const interval = setInterval(() => {
      // Simular mudanças de status ocasionais para demonstração
      setBis(prevBis => 
        prevBis.map(bi => {
          // 5% de chance de mudança aleatória de status para demonstração
          if (Math.random() < 0.05 && bi.status === 'active' && bi.currentStatus === 'idle') {
            return { ...bi, currentStatus: 'running' as const };
          }
          return bi;
        })
      );
    }, TIME_CONFIGS.AUTO_REFRESH);

    return () => clearInterval(interval);
  }, []);

  // Ordenar logs por timestamp (mais recente primeiro)
  const sortedLogs = LogService.sortLogsByTimestamp(logs);

  return {
    // Estados
    bis,
    logs: sortedLogs,
    loading,
    
    // Ações
    addBi,
    toggleBiStatus,
    executeBiAction,
    
    // Estatísticas
    getActiveBisCount,
    getSuccessfulExecutionsToday,
    getErrorCount
  };
};