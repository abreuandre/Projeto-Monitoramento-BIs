// ============================================
// COMPONENTE STATUS BADGE
// ============================================
import React from 'react';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle 
} from 'lucide-react';
import type { StatusType } from '../../types';

/**
 * Props do componente StatusBadge
 */
interface StatusBadgeProps {
  status: StatusType; // Tipo do status a ser exibido
  size?: 'sm' | 'md'; // Tamanho do badge
}

/**
 * Componente que exibe badges coloridos com ícones para diferentes status
 * Usado para mostrar o estado atual dos BIs e logs
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({ 
  status, 
  size = 'sm' 
}) => {
  /**
   * Função que retorna configuração (cor, ícone, texto) baseada no status
   */
  const getStatusConfig = (status: StatusType) => {
    switch (status) {
      case 'running':
        return { 
          color: 'bg-blue-100 text-blue-800', 
          icon: Clock, 
          text: 'Executando' 
        };
      case 'success':
        return { 
          color: 'bg-green-100 text-green-800', 
          icon: CheckCircle, 
          text: 'Sucesso' 
        };
      case 'error':
        return { 
          color: 'bg-red-100 text-red-800', 
          icon: XCircle, 
          text: 'Erro' 
        };
      case 'idle':
        return { 
          color: 'bg-gray-100 text-gray-800', 
          icon: Clock, 
          text: 'Aguardando' 
        };
      case 'active':
        return { 
          color: 'bg-green-100 text-green-800', 
          icon: CheckCircle, 
          text: 'Ativo' 
        };
      case 'inactive':
        return { 
          color: 'bg-gray-100 text-gray-800', 
          icon: XCircle, 
          text: 'Inativo' 
        };
      default:
        return { 
          color: 'bg-gray-100 text-gray-800', 
          icon: AlertTriangle, 
          text: status 
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;
  
  // Classe CSS baseada no tamanho
  const sizeClass = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-sm';

  return (
    <span 
      className={`
        inline-flex items-center gap-1 rounded-full font-medium
        ${config.color} 
        ${sizeClass}
      `}
    >
      <Icon size={size === 'sm' ? 12 : 14} />
      {config.text}
    </span>
  );
};