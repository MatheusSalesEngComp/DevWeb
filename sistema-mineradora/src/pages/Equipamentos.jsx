import React, { useState, useEffect } from 'react';
import EquipamentoForm from '../components/EquipamentoForm';
import Equipamento from '../components/EquipamentoCard';
import supabase from '../services/supabase';

export default function Equipamentos() {
  const [listaEquipamentos, setListaEquipamentos] = useState([]);

  async function carregarEquipamentos() {
    try {
      const { data, error } = await supabase.from('equipamentos').select('*');
      if (error) throw error;
      setListaEquipamentos(data || []);
    } catch (error) {
      console.error('Erro ao buscar equipamentos:', error.message);
    }
  }

  useEffect(() => {
    carregarEquipamentos();
  }, []);

  async function adicionarNovoEquipamento(dados) {
    try {
      const { error } = await supabase.from('equipamentos').insert([dados]);
      if (error) throw error;
      carregarEquipamentos();
    } catch (error) {
      alert('Erro ao cadastrar equipamento no banco!');
      console.error(error);
    }
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }} className="animar-texto">
      <h2 style={{ color: '#0f4c81', marginBottom: '20px' }}>Gestão de Equipamentos</h2>
      
      <EquipamentoForm aoCadastrar={adicionarNovoEquipamento} />

      <h3 style={{ color: '#475569', textAlign: 'left', marginBottom: '20px' }}>
        Maquinários em Operação
      </h3>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
        {listaEquipamentos.map((equip, index) => (
          <Equipamento key={equip.id || index} nome={equip.nome} setor={equip.setor} />
        ))}
      </div>
    </div>
  );
}