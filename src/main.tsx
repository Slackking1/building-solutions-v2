import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// 100% offline bundled typography via @fontsource
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';

import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';

import '@fontsource/noto-sans-georgian/400.css';
import '@fontsource/noto-sans-georgian/600.css';
import '@fontsource/noto-sans-georgian/700.css';

import './index.css';
import App from './App';

async function mount() {
  const root = createRoot(document.getElementById('root')!);


  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

void mount();
