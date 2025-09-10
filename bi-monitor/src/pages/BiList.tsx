// ============================================
// PÁGINA LISTA DE BIS
// ============================================
import React from 'react';
import { Building2, Bot, List } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/common/StatusBadge';
import type { BiItem } from '../types';

/**
 * Props do componente BiList
 */
interface BiListProps {
  bis: BiItem[]; // Lista de BIs cadastrados
  onToggleStatus: (id: string) => void; // Função para ativar/desativar BI
}

/**
 * Componente BiList - Lista todos os BIs cadastrados em formato de tabela
 */
export const BiList: React.FC<BiListProps> = ({ bis, onToggleStatus }) => {
  return (
    <div className="space-y-6">
      {/* Header da página */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Lista de BIs</h1>
        <div className="text-sm text-gray-500">
          Total: {bis.length} BIs cadastrados
        </div>
      </div>
      
      {/* Card com tabela */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Cabeçalho da tabela */}
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  BI / Robô
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Setor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Descrição
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado Atual
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            
            {/* Corpo da tabela */}
            <tbody className="bg-white divide-y divide-gray-200">
              {bis.map((bi) => (
                <tr key={bi.id} className="hover:bg-gray-50 transition-colors">
                  {/* Coluna: Nome do BI e Robô */}
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {bi.name}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                        <Bot size={14} />
                        {bi.robot}
                      </div>
                    </div>
                  </td>
                  
                  {/* Coluna: Setor */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Building2 size={14} className="text-gray-400" />
                      <span className="text-sm text-gray-900">{bi.sector}</span>
                    </div>
                  </td>
                  
                  {/* Coluna: Descrição */}
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600 max-w-xs">
                      {bi.description || (
                        <span className="text-gray-400 italic">Sem descrição</span>
                      )}
                    </div>
                  </td>
                  
                  {/* Coluna: Status (Ativo/Inativo) */}
                  <td className="px-6 py-4">
                    <StatusBadge status={bi.status} />
                  </td>
                  
                  {/* Coluna: Estado Atual (Running/Success/Error/Idle) */}
                  <td className="px-6 py-4">
                    <StatusBadge status={bi.currentStatus} />
                  </td>
                  
                  {/* Coluna: Ações */}
                  <td className="px-6 py-4">
                    <Button
                      size="sm"
                      variant={bi.status === 'active' ? 'danger' : 'success'}
                      onClick={() => onToggleStatus(bi.id)}
                    >
                      {bi.status === 'active' ? 'Desativar' : 'Ativar'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mensagem quando não há BIs cadastrados */}
        {bis.length === 0 && (
          <div className="text-center py-12">
            <List size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum BI cadastrado
            </h3>
            <p className="text-gray-500">
              Cadastre seu primeiro BI para visualizar a lista
            </p>
          </div>
        )}
      </Card>

      {/* Informações adicionais */}
      {bis.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card: BIs Ativos */}
          <Card padding className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {bis.filter(bi => bi.status === 'active').length}
            </div>
            <div className="text-sm text-gray-600">BIs Ativos</div>
          </Card>
          
          {/* Card: BIs Inativos */}
          <Card padding className="text-center">
            <div className="text-2xl font-bold text-gray-600">
              {bis.filter(bi => bi.status === 'inactive').length}
            </div>
            <div className="text-sm text-gray-600">BIs Inativos</div>
          </Card>
          
          {/* Card: BIs com Sucesso */}
          <Card padding className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {bis.filter(bi => bi.currentStatus === 'success').length}
            </div>
            <div className="text-sm text-gray-600">Últimas Execuções com Sucesso</div>
          </Card>
        </div>
      )}
    </div>
  );
};