import React, { useState, useEffect } from 'react';
import FuncionarioForm from '../components/FuncionarioForm';
import FuncionarioCard from '../components/FuncionarioCard';
import supabase from '../services/supabase';

export default function Funcionarios() {
  const [listaFuncionarios, setListaFuncionarios] = useState([]);

  async function carregarFuncionarios() {
    try {
      const { data, error } = await supabase.from('funcionarios').select('*');
      if (error) throw error;
      setListaFuncionarios(data || []);
    } catch (error) {
      console.error('Erro ao buscar funcionários:', error.message);
    }
  }

  useEffect(() => {
    carregarFuncionarios();
  }, []);

  async function adicionarNovoFuncionario(dados) {
    try {
      const { error } = await supabase.from('funcionarios').insert([dados]);
      if (error) throw error;
      carregarFuncionarios();
    } catch (error) {
      alert('Erro ao cadastrar funcionário no banco!');
      console.error(error);
    }
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }} className="animar-texto">
      <h2 style={{ color: '#0f4c81', marginBottom: '20px' }}>Gestão de Funcionários</h2>
      
      <FuncionarioForm aoCadastrar={adicionarNovoFuncionario} />

      <h3 style={{ color: '#475569', textAlign: 'left', marginBottom: '20px' }}>
        Quadro de Colaboradores
      </h3>

      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
        {listaFuncionarios.map((func, index) => (
          <FuncionarioCard key={func.id || index} nome={func.nome} cargo={func.cargo} />
        ))}
      </div>
    </div>
  );
}