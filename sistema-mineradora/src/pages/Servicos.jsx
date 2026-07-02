import React, { useState, useEffect } from 'react';
import ServicoForm from '../components/ServicoForm';
import ServicoCard from '../components/ServicoCard';
import supabase from '../services/supabase';

export default function Servicos() {
  const [listaServicos, setListaServicos] = useState([]);

  async function carregarServicos() {
    try {
      const { data, error } = await supabase.from('servicos').select('*');
      if (error) throw error;
      setListaServicos(data || []);
    } catch (error) {
      console.error('Erro ao buscar serviços:', error.message);
    }
  }

  useEffect(() => {
    carregarServicos();
  }, []);

  async function adicionarNovoServico(dados) {
    try {
      const { error } = await supabase.from('servicos').insert([dados]);
      if (error) throw error;
      carregarServicos();
    } catch (error) {
      alert('Erro ao cadastrar serviço no banco!');
      console.error(error);
    }
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }} className="animar-texto">
      <h2 style={{ color: '#0f4c81', marginBottom: '20px' }}>Ordem de Serviços</h2>
      
      <ServicoForm aoCadastrar={adicionarNovoServico} />

      <h3 style={{ color: '#475569', textAlign: 'left', marginBottom: '20px' }}>
        Manutenções e Atividades Agendadas
      </h3>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
        {listaServicos.map((serv, index) => (
          <ServicoCard key={serv.id || index} nome={serv.nome} equipamento={serv.equipamento} />
        ))}
      </div>
    </div>
  );
}