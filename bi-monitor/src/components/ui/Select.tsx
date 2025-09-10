// ============================================
// COMPONENTE SELECT REUTILIZÁVEL
// ============================================
import React from 'react';

/**
 * Interface para as opções do select
 */
interface SelectOption {
  value: string;
  label: string;
}

/**
 * Props do componente Select
 */
interface SelectProps {
  label: string; // Texto da label
  value: string; // Valor selecionado
  onChange: (value: string) => void; // Função chamada quando seleção muda
  options: SelectOption[]; // Array de opções disponíveis
  placeholder?: string; // Texto quando nenhuma opção está selecionada
  required?: boolean; // Se o campo é obrigatório
  error?: string; // Mensagem de erro
}

/**
 * Componente Select/Dropdown reutilizável
 */
export const Select: React.FC<SelectProps> = ({ 
  label, 
  value, 
  onChange, 
  options,
  placeholder = "Selecione uma opção",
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
      
      {/* Select field */}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={`
          w-full px-3 py-2 border rounded-lg 
          focus:ring-2 focus:ring-blue-500 focus:border-transparent
          transition-colors bg-white
          ${error 
            ? 'border-red-300 focus:ring-red-500' 
            : 'border-gray-300'
          }
        `}
      >
        {/* Opção placeholder (se valor estiver vazio) */}
        <option value="" disabled>
          {placeholder}
        </option>
        
        {/* Renderizar todas as opções */}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {/* Mensagem de erro */}
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};