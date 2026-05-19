import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/reset.css';
import './styles/theme.css';
import './styles/game-overhaul.css';
import { App } from './app/App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
