import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#141B2D',
            color: '#F5F7FB',
            border: '1px solid #1E2744',
            fontSize: '13px',
            padding: '10px 14px',
            borderRadius: '10px',
          },
        }}
      />
    </HashRouter>
  </React.StrictMode>,
);
