import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { registerSW } from 'virtual:pwa-register';

import App from './App';
import { AuthProvider } from './state/AuthContext';
import { registerNativeAuthCallback } from './lib/nativeAuthCallback';
import NativeBackButton from './lib/NativeBackButton';

import './styles.css';
import './theme.css';
import './styles/market-home.css';
import './styles/messages.css';
import './styles/safe-area.css';

// Installation depuis Chrome (PWA) : service worker uniquement sur le web, jamais dans l'app Android native.
if (!Capacitor.isNativePlatform()) {
  registerSW({ immediate: true });
}

// Enregistre le retour OAuth Android avant le montage de l'interface.
void registerNativeAuthCallback();

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <NativeBackButton />
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
