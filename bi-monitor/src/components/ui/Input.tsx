// ============================================
// COMPONENTE INPUT REUTILIZÁVEL
// ============================================
import React from 'react';

/**
 * Props do componente Input
 */
interface InputProps {
  label: string; // Texto da label
  value: string; // Valor atual do input
  onChange: (value: string) => void; // Função chamada quando valor muda
  placeholder?: string; // Texto de placeholder
  type?: string; // Tipo HTML do input (text, email, password, etc.)
  required?: boolean; // Se o campo é obrigatório
  error?: string; // Mensagem de erro para mostrar
}

/**
 * Componente Input com label e tratamento de erros
 */
export const Input: React.FC<InputProps> = ({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  type = 'text',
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
      
      {/* Input field */}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={`
          w-full px-3 py-2 border rounded-lg 
          focus:ring-2 focus:ring-blue-500 focus:border-transparent
          transition-colors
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