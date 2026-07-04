import React, { useState, useEffect } from 'react';
import CidadeForm from '../components/CidadeForm';
import CidadeCard from '../components/CidadeCard';
import supabase from '../services/supabase'; 

export default function Cidades() {
  const [listaCidades, setListaCidades] = useState([]);

  async function carregarCidades() {
    try {
      const { data, error } = await supabase.from('cidades').select('*');
      if (error) throw error;
      setListaCidades(data || []);
    } catch (error) {
      console.error('Erro ao buscar cidades:', error.message);
    }
  }

  useEffect(() => {
    carregarCidades();
  }, []);

  async function adicionarNovaCidade(dados) {
    try {
      const { error } = await supabase.from('cidades').insert([dados]);
      if (error) throw error;
      
      carregarCidades(); 
    } catch (error) {
      alert('Erro ao cadastrar cidade no banco!');
      console.error(error);
    }
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }} className="animar-texto">
      <h2 style={{ color: '#0f4c81', marginBottom: '20px' }}>Gestão de Cidades</h2>
      
      <CidadeForm aoCadastrar={adicionarNovaCidade} listaCidades={listaCidades} />

      <h3 style={{ color: '#475569', textAlign: 'left', marginBottom: '20px' }}>
        Polos de Operação Ativos
      </h3>

      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
        {listaCidades.map((cidade, index) => (
          <CidadeCard key={cidade.id || index} nome={cidade.nome} />
        ))}
      </div>
    </div>
  );
}