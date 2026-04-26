import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeUIProvider } from 'theme-ui';
import { App } from './App';
import { theme } from './theme';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ThemeUIProvider theme={theme}>
      <App />
    </ThemeUIProvider>
  </React.StrictMode>,
);
