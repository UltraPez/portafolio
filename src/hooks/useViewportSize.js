import { useEffect, useState } from 'react';

// Tamaño de la ventana. Hace falta para saber en qué punto de la pantalla cae
// un elemento del paisaje: el lienzo es fijo, pero el recorte depende de la
// ventana.
export function useViewportSize() {
  const [size, setSize] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  useEffect(() => {
    let frame = 0;

    function handleResize() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setSize({ width: window.innerWidth, height: window.innerHeight });
      });
    }

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return size;
}
