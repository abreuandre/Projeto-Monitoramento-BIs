// ============================================
// CONSTANTES DO SISTEMA
// ============================================

/**
 * Opções para o campo Status no cadastro de BIs
 */
export const STATUS_OPTIONS = [
    { value: 'active', label: 'Ativo' },
    { value: 'inactive', label: 'Inativo' }
  ] as const;
  
  /**
   * Opções para filtro de logs
   */
  export const LOG_FILTER_OPTIONS = [
    { value: 'all', label: 'Todos' },
    { value: 'success', label: 'Sucessos' },
    { value: 'error', label: 'Erros' },
    { value: 'warning', label: 'Avisos' },
    { value: 'info', label: 'Informações' }
  ] as const;
  
  /**
   * Mensagens de erro comuns que podem ocorrer
   */
  export const ERROR_MESSAGES = {
    CONNECTION_TIMEOUT: 'Connection timeout after 30 seconds',
    NETWORK_ERROR: 'Erro de conectividade de rede',
    DATABASE_ERROR: 'Falha na conexão com banco de dados',
    AUTHENTICATION_ERROR: 'Erro de autenticação',
    PERMISSION_ERROR: 'Permissões insuficientes',
    FILE_NOT_FOUND: 'Arquivo de dados não encontrado',
    SCRIPT_ERROR: 'Erro na execução do script',
    MEMORY_ERROR: 'Memória insuficiente'
  } as const;
  
  /**
   * Mensagens de sucesso
   */
  export const SUCCESS_MESSAGES = {
    EXECUTION_SUCCESS: 'Execução concluída com sucesso',
    BI_REGISTERED: 'BI cadastrado com sucesso',
    BI_UPDATED: 'BI atualizado com sucesso',
    BI_DELETED: 'BI removido com sucesso'
  } as const;
  
  /**
   * Configurações de tempo (em milissegundos)
   */
  export const TIME_CONFIGS = {
    SIMULATION_DELAY: 3000, // 3 segundos para simular execução
    AUTO_REFRESH: 30000, // 30 segundos para auto-refresh do dashboard
    SUCCESS_RATE: 0.7 // 70% de taxa de sucesso na simulação
  } as const;