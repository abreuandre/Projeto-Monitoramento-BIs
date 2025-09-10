// ============================================
// PONTO DE ENTRADA DA APLICAÇÃO
// ============================================
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Arquivo CSS com Tailwind

// Renderizar a aplicação na div#root
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
