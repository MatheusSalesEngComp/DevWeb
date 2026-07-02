import React from 'react';

export default function ServicoCard({ nome, equipamento }) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      padding: '15px 20px',
      borderRadius: '8px',
      width: '240px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
      borderLeft: '5px solid #eab308',
      textAlign: 'left'
    }}>
      <h4 style={{ margin: '0 0 5px 0', color: '#1e293b', fontSize: '1.1rem' }}>{nome}</h4>
      <p style={{ margin: '0', color: '#64748b', fontSize: '0.9rem' }}>
        <strong>Máquina:</strong> {equipamento}
      </p>
    </div>
  );
}