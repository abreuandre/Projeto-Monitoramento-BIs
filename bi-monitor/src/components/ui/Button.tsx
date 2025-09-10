// ============================================
// COMPONENTE BUTTON REUTILIZÁVEL
// ============================================
import React from 'react';

/**
 * Props do componente Button
 */
interface ButtonProps {
  children: React.ReactNode; // Conteúdo do botão (texto, ícones, etc.)
  onClick?: () => void; // Função executada no clique
  variant?: 'primary' | 'secondary' | 'danger' | 'success'; // Variação visual
  size?: 'sm' | 'md'; // Tamanho do botão
  disabled?: boolean; // Se o botão está desabilitado
  type?: 'button' | 'submit' | 'reset'; // Tipo HTML do botão
}

/**
 * Componente Button reutilizável
 * Suporta diferentes variações de cor, tamanho e estados
 */
export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  type = 'button'
}) => {
  /**
   * Função que retorna as classes CSS baseadas na variação
   */
  const getVariantClass = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 hover:bg-blue-700 text-white';
      case 'secondary':
        return 'bg-gray-100 hover:bg-gray-200 text-gray-700';
      case 'danger':
        return 'bg-red-600 hover:bg-red-700 text-white';
      case 'success':
        return 'bg-green-600 hover:bg-green-700 text-white';
      default:
        return 'bg-blue-600 hover:bg-blue-700 text-white';
    }
  };

  /**
   * Classe CSS baseada no tamanho
   */
  const sizeClass = size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 
        rounded-lg font-medium transition-colors
        ${getVariantClass()} 
        ${sizeClass} 
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      {children}
    </button>
  );
};