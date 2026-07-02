import React from 'react';

export default function EquipamentoCard({ nome, setor }) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      padding: '20px',
      borderRadius: '8px',
      width: '240px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      borderLeft: '5px solid #0f4c81', 
      textAlign: 'left'
    }}>
      <h3 style={{ margin: '0 0 8px 0', color: '#1e293b', fontSize: '1.2rem' }}>{nome}</h3>
      <p style={{ margin: '0', color: '#64748b', fontSize: '0.95rem' }}>
        <strong>Setor:</strong> {setor}
      </p>
    </div>
  );
}