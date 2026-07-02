import React from 'react';

export default function Menu({ setPagina }) {
  return (
    <nav style={{ 
      padding: '20px', 
      background: '#f8fafc', 
      display: 'flex',
      justifyContent: 'center',
      gap: '12px',
      margin: '0',
      width: '100%',
      boxSizing: 'border-box',
      borderBottom: '1px solid #e2e8f0' 
    }}>
      <button onClick={() => setPagina('inicio')} style={estiloBotao}>Início</button>
      <button onClick={() => setPagina('equipamentos')} style={estiloBotao}>Equipamentos</button>
      <button onClick={() => setPagina('cidades')} style={estiloBotao}>Cidades</button>
      <button onClick={() => setPagina('funcionarios')} style={estiloBotao}>Funcionários</button>
      <button onClick={() => setPagina('servicos')} style={estiloBotao}>Serviços</button>
    </nav>
  );
}

const estiloBotao = {
  padding: '10px 20px',
  background: '#475569',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  fontWeight: 'bold',
  transition: 'background 0.2s'
};