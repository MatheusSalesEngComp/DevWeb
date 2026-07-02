import React, { useState } from 'react';

export default function EquipamentoForm({ aoCadastrar }) {
  const [nome, setNome] = useState('');
  const [setor, setSetor] = useState('');

  function enviarDados(e) {
    e.preventDefault();

    if (!nome || !setor) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    aoCadastrar({ nome, setor });

    setNome('');
    setSetor('');
  }

  return (
    <form onSubmit={enviarDados} style={{
      backgroundColor: '#ffffff',
      padding: '20px',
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
        placeholder="Nome do Equipamento (Ex: Britador)" 
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        style={estiloInput}
      />
      <input 
        type="text" 
        placeholder="Setor (Ex: Moagem)" 
        value={setor}
        onChange={(e) => setSetor(e.target.value)}
        style={estiloInput}
      />
      <button type="submit" style={{
        padding: '10px 20px',
        backgroundColor: '#0f4c81',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}>
        Cadastrar
      </button>
    </form>
  );
}

const estiloInput = {
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #cbd5e1',
  width: '220px',
  outline: 'none'
};