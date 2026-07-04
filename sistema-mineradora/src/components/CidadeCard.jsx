import React from 'react';

export default function CidadeCard({ nome }) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      padding: '12px 25px',
      borderRadius: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      border: '1px solid #e2e8f0',
      color: '#334155',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      <span style={{ color: 'rgb(109, 120, 121)', fontSize: '1.2rem' }}>{nome}</span>
      
    </div>
  );
}