import React, { useState } from 'react';

export default function FuncionarioForm({ aoCadastrar }) {
  // Toda a lógica de capturar o que é digitado fica isolada aqui dentro
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');

  function enviarDados(e) {
    e.preventDefault();

    if (!nome || !cargo) {
      alert('Por favor, preencha todos os campos do funcionário!');
      return;
    }

    // Passa os dados coletados para a função que a página nos enviou
    aoCadastrar({ nome, cargo });

    // Limpa os campos locais de digitação
    setNome('');
    setCargo('');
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
        placeholder="Nome do Funcionário" 
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        style={estiloInput}
      />
      <input 
        type="text" 
        placeholder="Cargo (Ex: Operador de Broca)" 
        value={cargo}
        onChange={(e) => setCargo(e.target.value)}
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
        Registrar Funcionário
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