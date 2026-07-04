import React from 'react';

export default function FuncionarioCard({ nome, cargo }) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      padding: '15px 20px',
      borderRadius: '8px',
      width: '220px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
      borderTop: '4px solid #10b981', 
      textAlign: 'left'
    }}>
      <h4 style={{ margin: '0 0 5px 0', color: '#1e293b', fontSize: '1.1rem' }}>{nome}</h4>
      <p style={{ margin: '0', color: '#64748b', fontSize: '0.9rem' }}>
        <strong>Cargo:</strong> {cargo}
      </p>
    </div>
  );
}