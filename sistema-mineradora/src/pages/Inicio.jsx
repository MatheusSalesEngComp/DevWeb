import React from 'react';
import imagem1 from '../assets/extracao.jpg';
import imagem2 from '../assets/minas.jpeg';

export default function Inicio() {
  return (
    <div style={{
      padding: '20px 30px 40px 30px', // Reduzimos o topo para colar no menu
      backgroundColor: '#f8fafc',
      textAlign: 'center'
    }}>
      
      <h1 className="animar-texto" style={{ 
        color: '#0f4c81', 
        marginBottom: '10px', 
        fontSize: '2.5rem',
        animationDelay: '0.2s'
      }}>
        Sistema Integrado da Mineradora
      </h1>

      <p className="animar-texto" style={{ 
        color: '#64748b', 
        fontSize: '1.1rem', 
        marginBottom: '40px',
        animationDelay: '0.5s',
        opacity: 0
      }}>
        Bem-vindo a era de inovação tecnológica na extração mineral!
      </p>

      <div className="animar-imagem" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        maxWidth: '800px',
        margin: '0 auto',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
        backgroundColor: '#e2e8f0',
        animationDelay: '0.9s',
        opacity: 0
      }}>
        
        <div style={{
          height: '350px',
          marginRight: '-15%',
          WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
          maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
          zIndex: 2
        }}>
          <img src={imagem1} alt="Extração" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        <div style={{
          height: '350px',
          marginLeft: '-15%',
          WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
          zIndex: 1
        }}>
          <img src={imagem2} alt="Minas" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

      </div>
    </div>
  );
}