import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';

import './styles/globals.css';
import { SceneStage } from './components/scene/SceneStage.jsx';

// El portafolio es una sola escena que no se desplaza: el paisaje es la
// navegación y cada elemento abre una sección. El mapa elemento→sección está
// en constants/scene.js.
//
// El tema no se toca aquí: el script de index.html lo aplica antes del primer
// pintado y AppearanceSwitch es quien lo cambia después.

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SceneStage />
  </StrictMode>
);
