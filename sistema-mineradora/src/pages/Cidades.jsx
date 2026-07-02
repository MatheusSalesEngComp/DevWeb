import React, { useState, useEffect } from 'react';
import CidadeForm from '../components/CidadeForm';
import CidadeCard from '../components/CidadeCard';
import supabase from '../services/supabase'; // Conexão que você acabou de criar

export default function Cidades() {
  const [listaCidades, setListaCidades] = useState([]);

  // 1. Função para BUSCAR as cidades direto do banco de dados
  async function carregarCidades() {
    try {
      const { data, error } = await supabase.from('cidades').select('*');
      if (error) throw error;
      setListaCidades(data || []);
    } catch (error) {
      console.error('Erro ao buscar cidades:', error.message);
    }
  }

  // O useEffect garante que as cidades sejam buscadas assim que a página abre
  useEffect(() => {
    carregarCidades();
  }, []);

  // 2. Função para SALVAR uma nova cidade no banco de dados
  async function adicionarNovaCidade(dados) {
    try {
      const { error } = await supabase.from('cidades').insert([dados]);
      if (error) throw error;
      
      // Se salvou com sucesso, recarrega a lista para mostrar a nova cidade na tela
      carregarCidades(); 
    } catch (error) {
      alert('Erro ao cadastrar cidade no banco!');
      console.error(error);
    }
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }} className="animar-texto">
      <h2 style={{ color: '#0f4c81', marginBottom: '20px' }}>Gestão de Cidades</h2>
      
      {/* O formulário envia os dados para a nossa função que salva no banco */}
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