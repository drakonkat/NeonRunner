import './index.css';

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { PostHogProvider } from 'posthog-js/react';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Configurazione PostHog tramite variabili d'ambiente.
// In un progetto Vite le variabili esposte al client devono iniziare con VITE_
const posthogKey = import.meta.env.VITE_POSTHOG_KEY;
const posthogHost = import.meta.env.VITE_POSTHOG_HOST || 'https://eu.i.posthog.com';

const options = {
  api_host: posthogHost,
  defaults: '2025-05-24' as const,
};

const root = ReactDOM.createRoot(rootElement);

// PostHog viene inizializzato solo se la chiave e' configurata,
// cosi' il gioco funziona senza analytics in locale.
const app = <App />;

root.render(
  <React.StrictMode>
    {posthogKey ? (
      <PostHogProvider apiKey={posthogKey} options={options}>
        {app}
      </PostHogProvider>
    ) : (
      app
    )}
  </React.StrictMode>
);