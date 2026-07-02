import React, { useState } from 'react';
import FuncionarioForm from '../components/FuncionarioForm';
import FuncionarioCard from '../components/FuncionarioCard';

export default function Funcionarios() {
  // Lista inicial de técnicos da mineradora em Crateús
  const [listaFuncionarios, setListaFuncionarios] = useState([
    { nome: 'Carlos Silva', cargo: 'Engenheiro de Minas' },
    { nome: 'Ana Souza', cargo: 'Técnica em Segurança' }
  ]);

  // Esta função recebe os dados prontos vindos do componente de formulário
  function adicionarNovoFuncionario(dadosDoFuncionario) {
    setListaFuncionarios([...listaFuncionarios, dadosDoFuncionario]);
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }} className="animar-texto">
      <h2 style={{ color: '#0f4c81', marginBottom: '20px' }}>Gestão de Funcionários</h2>
      
      {/* Acoplamos o componente de funcionalidade pura aqui */}
      <FuncionarioForm aoCadastrar={adicionarNovoFuncionario} />

      <h3 style={{ color: '#475569', textAlign: 'left', marginBottom: '20px' }}>
        Equipe de Campo Registrada
      </h3>

      {/* Grid de apresentação dos cards */}
      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        justifyContent: 'flex-start'
      }}>
        {listaFuncionarios.map((func, index) => (
          <FuncionarioCard 
            key={index} 
            nome={func.nome} 
            cargo={func.cargo} 
          />
        ))}
      </div>
    </div>
  );
}