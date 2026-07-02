import React, { useState } from 'react';

export default function ServicoForm({ aoCadastrar }) {
  const [nome, setNome] = useState('');
  const [equipamento, setEquipamento] = useState('');

  function enviarDados(e) {
    e.preventDefault();

    if (!nome || !equipamento) {
      alert('Por favor, preencha todos os campos do serviço!');
      return;
    }

    aoCadastrar({ nome, equipamento });

    setNome('');
    setEquipamento('');
  }

  return (
    <form onSubmit={enviarDados} style={{
      backgroundColor: '#ffffff',
      padding: '25px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      display: 'flex',
      justifyContent: 'center',
      gap: '15px',
      flexWrap: 'wrap',
      marginBottom: '40px'
    }}>
      <input 
        type="text" 
        placeholder="Descrição do Serviço (Ex: Troca de Óleo)" 
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        style={estiloInput}
      />
      <input 
        type="text" 
        placeholder="Equipamento Relacionado" 
        value={equipamento}
        onChange={(e) => setEquipamento(e.target.value)} 
        style={estiloInput}
      />
      <button type="submit" style={{
        padding: '10px 25px',
        backgroundColor: '#0f4c81',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}>
        Abrir Ordem de Serviço
      </button>
    </form>
  );
}

const estiloInput = {
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #cbd5e1',
  width: '240px',
  outline: 'none'
};