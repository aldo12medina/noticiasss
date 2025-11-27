import { useState } from 'react';
import './App.css';
import Inicio from './pages/Inicio';
import Login from './pages/Login';
import Eventos from './pages/Eventos';
import Secciones from './pages/Secciones';
import Reporteros from './pages/Reporteros';
import Contacto from './pages/Contacto';
import FormNews from './pages/FormNews';

function App() {
  const [currentPage, setCurrentPage] = useState('inicio');

  const renderPage = () => {
    switch(currentPage) {
      case 'inicio':
        return <Inicio />;
      case 'login':
        return <Login />;
      case 'eventos':
        return <Eventos />;
      case 'secciones':
        return <Secciones />;
      case 'reporteros':
        return <Reporteros />;
      case 'contacto':
        return <Contacto />;
      case 'form':
        return <FormNews />;
      default:
        return <Inicio />;
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Noticias</h1>
      </header>

      <nav className="app-nav">
        <button onClick={() => setCurrentPage('inicio')}>Inicio</button>
        <button onClick={() => setCurrentPage('login')}>Iniciar Sesión</button>
        <button onClick={() => setCurrentPage('eventos')}>Eventos</button>
        <button onClick={() => setCurrentPage('secciones')}>Secciones</button>
        <button onClick={() => setCurrentPage('reporteros')}>Reporteros</button>
        <button onClick={() => setCurrentPage('contacto')}>Contacto</button>
        <button onClick={() => setCurrentPage('form')}>Agregar Noticia</button>
      </nav>

      <main className="app-main">
        {renderPage()}
      </main>

      <footer className="app-footer">
        <p>© 2025 Portal de Noticias. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
