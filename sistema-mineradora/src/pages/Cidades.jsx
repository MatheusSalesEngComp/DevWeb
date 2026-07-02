import React, { useState } from 'react';
import CidadeForm from '../components/CidadeForm';
import CidadeCard from '../components/CidadeCard';

export default function Cidades() {
  const [listaCidades, setListaCidades] = useState([
    { nome: 'Crateús' },
    { nome: 'Novo Oriente' }
  ]);

  function adicionarNovaCidade(dados) {
    setListaCidades([...listaCidades, dados]);
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }} className="animar-texto">
      <h2 style={{ color: '#0f4c81', marginBottom: '20px' }}>Gestão de Cidades</h2>
      
      <CidadeForm aoCadastrar={adicionarNovaCidade} listaCidades={listaCidades} />

      <h3 style={{ color: '#475569', textAlign: 'left', marginBottom: '20px' }}>
        Polos de Operação Ativos
      </h3>

      <div style={{
        display: 'flex',
        gap: '15px',
        flexWrap: 'wrap',
        justifyContent: 'flex-start'
      }}>
        {listaCidades.map((cidade, index) => (
          <CidadeCard key={index} nome={cidade.nome} />
        ))}
      </div>
    </div>
  );
}