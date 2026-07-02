import React, { useState } from 'react';
import ServicoForm from '../components/ServicoForm';
import ServicoCard from '../components/ServicoCard';

export default function Servicos() {
  const [listaServicos, setListaServicos] = useState([
    { nome: 'Manutenção Preventiva', equipamento: 'Escavadeira Cat 320' },
    { nome: 'Calibração de Sensor', equipamento: 'Broca Perfuratriz' }
  ]);

  function adicionarNovoServico(dadosDoServico) {
    setListaServicos([...listaServicos, dadosDoServico]);
  }

  return (
    <div style={{ padding: '30px', textAlign: 'center' }} className="animar-texto">
      <h2 style={{ color: '#0f4c81', marginBottom: '20px' }}>Gestão de Serviços</h2>
      
      <ServicoForm aoCadastrar={adicionarNovoServico} />

      <h3 style={{ color: '#475569', textAlign: 'left', marginBottom: '20px' }}>
        Ordens de Serviço Ativas
      </h3>

      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        justifyContent: 'flex-start'
      }}>
        {listaServicos.map((serv, index) => (
          <ServicoCard 
            key={index} 
            nome={serv.nome} 
            equipamento={serv.equipamento} 
          />
        ))}
      </div>
    </div>
  );
}