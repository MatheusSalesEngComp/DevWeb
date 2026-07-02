import React, { useState } from 'react';

export default function CidadeForm({ aoCadastrar, listaCidades }) {
  const [nome, setNome] = useState('');

  function enviarDados(e) {
    e.preventDefault();

    const nomeFormatado = nome.trim();

    if (!nomeFormatado) {
      alert('Por favor, digite o nome da cidade!');
      return;
    }

    const jaExiste = listaCidades.some(
      (cidade) => cidade.nome.toLowerCase() === nomeFormatado.toLowerCase()
    );

    if (jaExiste) {
      alert('Esta cidade já está cadastrada!');
      return;
    }

    aoCadastrar({ nome: nomeFormatado });
    setNome('');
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
      marginBottom: '40px'
    }}>
      <input 
        type="text" 
        placeholder="Nome da Cidade (Ex: Independência)" 
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        style={{
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #cbd5e1',
          width: '280px',
          outline: 'none'
        }}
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
        Adicionar Polo
      </button>
    </form>
  );
}