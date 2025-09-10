// ============================================
// PÁGINA CADASTRO DE BIS
// ============================================
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Textarea } from '../components/ui/Textarea';
import { STATUS_OPTIONS } from '../utils/constants';
import type { BiItem } from '../types';

/**
 * Props do componente BiRegistration
 */
interface BiRegistrationProps {
  onAddBi: (bi: Omit<BiItem, 'id'>) => void; // Função para adicionar novo BI
}

/**
 * Interface para os dados do formulário
 */
interface FormData {
  name: string;
  sector: string;
  robot: string;
  description: string;
  status: 'active' | 'inactive';
}

/**
 * Interface para os erros de validação
 */
interface FormErrors {
  name?: string;
  sector?: string;
  robot?: string;
}

/**
 * Componente BiRegistration - Formulário de cadastro de novos BIs
 */
export const BiRegistration: React.FC<BiRegistrationProps> = ({ onAddBi }) => {
  // Estado do formulário
  const [form, setForm] = useState<FormData>({
    name: '',
    sector: '',
    robot: '',
    description: '',
    status: 'active'
  });

  // Estado dos erros de validação
  const [errors, setErrors] = useState<FormErrors>({});

  /**
   * Função para validar os campos obrigatórios
   */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validar campo Nome
    if (!form.name.trim()) {
      newErrors.name = 'Nome do BI é obrigatório';
    }

    // Validar campo Setor
    if (!form.sector.trim()) {
      newErrors.setor = 'Setor é obrigatório';
    }

    // Validar campo Robô
    if (!form.robot.trim()) {
      newErrors.robot = 'Nome do robô/script é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Função para lidar com o envio do formulário
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar formulário antes de enviar
    if (!validateForm()) {
      return;
    }

    // Criar novo BI com dados padrão
    const newBi: Omit<BiItem, 'id'> = {
      ...form,
      currentStatus: 'idle', // Status inicial sempre 'idle'
      updatedToday: false // Novo BI não foi atualizado hoje
    };

    // Chamar função para adicionar BI
    onAddBi(newBi);

    // Limpar formulário após envio
    setForm({
      name: '',
      sector: '',
      robot: '',
      description: '',
      status: 'active'
    });

    // Limpar erros
    setErrors({});
  };

  /**
   * Função para atualizar campo específico do formulário
   */
  const updateField = (field: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    
    // Limpar erro do campo quando usuário começar a digitar
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header da página */}
      <h1 className="text-2xl font-bold text-gray-900">Cadastro de BIs</h1>
      
      {/* Card com formulário */}
      <Card padding>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Primeira linha: Nome e Setor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nome do BI"
              value={form.name}
              onChange={(value) => updateField('name', value)}
              placeholder="Ex: Relatório de Vendas"
              required
              error={errors.name}
            />
            
            <Input
              label="Setor"
              value={form.sector}
              onChange={(value) => updateField('sector', value)}
              placeholder="Ex: Comercial, Financeiro"
              required
              error={errors.sector}
            />
          </div>

          {/* Segunda linha: Robô e Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Robô/Script"
              value={form.robot}
              onChange={(value) => updateField('robot', value)}
              placeholder="Ex: sales_robot.py, finance.js"
              required
              error={errors.robot}
            />
            
            <Select
              label="Status"
              value={form.status}
              onChange={(value) => updateField('status', value)}
              options={STATUS_OPTIONS}
              required
            />
          </div>

          {/* Terceira linha: Descrição (campo completo) */}
          <Textarea
            label="Descrição"
            value={form.description}
            onChange={(value) => updateField('description', value)}
            placeholder="Descreva a função deste BI..."
            rows={4}
          />

          {/* Botão de envio */}
          <div className="flex justify-end">
            <Button type="submit">
              <Plus size={16} />
              Cadastrar BI
            </Button>
          </div>
        </form>
      </Card>

      {/* Dica para o usuário */}
      <Card className="bg-blue-50 border-blue-200">
        <div className="p-4">
          <h3 className="text-sm font-medium text-blue-800 mb-2">
            💡 Dicas para o cadastro:
          </h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Use nomes descritivos para facilitar a identificação</li>
            <li>• No campo "Robô/Script", inclua a extensão do arquivo (.py, .js, etc.)</li>
            <li>• A descrição ajuda outros usuários a entenderem a função do BI</li>
            <li>• BIs cadastrados como "Inativo" não aparecerão no dashboard</li>
          </ul>
        </div>
      </Card>
    </div>
  );
};