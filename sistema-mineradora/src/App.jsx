import React, { useState } from 'react';
import Menu from './components/Menu';
import Inicio from './pages/Inicio';
import Equipamentos from './pages/Equipamentos';
import Cidades from './pages/Cidades';
import Funcionarios from './pages/Funcionarios';
import Servicos from './pages/Servicos';

function App() {
  const [pagina, setPagina] = useState('inicio');

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      backgroundColor: '#f8fafc', 
      minHeight: '100vh', 
      width: '100%',
      position: 'absolute',
      top: 0,
      left: 0,
      margin: 0,
      padding: 0,
      boxSizing: 'border-box'
    }}>
      <div style={{ 
        backgroundColor: '#f8fafc', 
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        margin: 0,
        padding: 0
      }}>
        <Menu setPagina={setPagina} />
        
        <div style={{ flex: 1, width: '100%', margin: 0, padding: 0 }}>
          {pagina === 'inicio' && <Inicio />}
          {pagina === 'equipamentos' && <Equipamentos />}
          {pagina === 'cidades' && <Cidades />}
          {pagina === 'funcionarios' && <Funcionarios />}
          {pagina === 'servicos' && <Servicos />}
        </div>
      </div>
    </div>
  );
}

export default App;