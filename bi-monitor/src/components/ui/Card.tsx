// ============================================
// COMPONENTE CARD REUTILIZÁVEL
// ============================================
import React from 'react';

/**
 * Props do componente Card
 */
interface CardProps {
  children: React.ReactNode; // Conteúdo do card
  className?: string; // Classes CSS adicionais
  padding?: boolean; // Se deve aplicar padding padrão
}

/**
 * Componente Card - container com sombra e bordas arredondadas
 * Usado para agrupar conteúdo relacionado
 */
export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  padding = false 
}) => {
  return (
    <div 
      className={`
        bg-white rounded-lg shadow-sm border border-gray-200 
        ${padding ? 'p-6' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};