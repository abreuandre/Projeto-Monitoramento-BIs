// ============================================
// UTILITÁRIOS PARA FORMATAÇÃO DE DATAS
// ============================================

/**
 * Formata uma data no padrão brasileiro (DD/MM/AAAA HH:MM)
 */
export const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };
  
  /**
   * Formata uma data com segundos (DD/MM/AAAA HH:MM:SS)
   * Usado principalmente nos logs
   */
  export const formatDateWithSeconds = (date: Date): string => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };
  
  /**
   * Converte minutos em formato legível (ex: 45min, 1h 30min)
   */
  export const formatDuration = (minutes: number): string => {
    if (minutes < 60) {
      return `${minutes}min`;
    }
    
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (mins === 0) {
      return `${hours}h`;
    }
    
    return `${hours}h ${mins}min`;
  };
  
  /**
   * Verifica se uma data é de hoje
   */
  export const isToday = (date: Date): boolean => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };
  
  /**
   * Calcula diferença entre duas datas em minutos
   */
  export const getMinutesDifference = (start: Date, end: Date): number => {
    const diffInMs = end.getTime() - start.getTime();
    return Math.round(diffInMs / (1000 * 60));
  };