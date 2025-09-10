// ============================================
// COMPONENTE TEXTAREA REUTILIZÁVEL
// ============================================
import React from 'react';

/**
 * Props do componente Textarea
 */
interface TextareaProps {
  label: string; // Texto da label
  value: string; // Valor atual do textarea
  onChange: (value: string) => void; // Função chamada quando valor muda
  placeholder?: string; // Texto de placeholder
  rows?: number; // Número de linhas visíveis
  required?: boolean; // Se o campo é obrigatório
  error?: string; // Mensagem de erro
}

/**
 * Componente Textarea para textos longos
 */
export const Textarea: React.FC<TextareaProps> = ({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  rows = 3,
  required = false,
  error
}) => {
  return (
    <div className="space-y-1">
      {/* Label do campo */}
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      {/* Textarea field */}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className={`
          w-full px-3 py-2 border rounded-lg 
          focus:ring-2 focus:ring-blue-500 focus:border-transparent
          transition-colors resize-none
          ${error 
            ? 'border-red-300 focus:ring-red-500' 
            : 'border-gray-300'
          }
        `}
      />
      
      {/* Mensagem de erro */}
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};