import { useState, useEffect, useRef, useCallback } from 'react';
import { NIVEL_MIN, NIVEL_MAX, clasificarNivel } from '../data/niveles';

const NIVEL_INICIAL = 2;
const PASO = 0.25; // metros que sube el río en cada "tick"
const INTERVALO_MS = 1500;

// Hook que controla la simulación de una crecida del río Yuna.
// Vive en App para que el simulacro siga activo aunque cambies de vista.
export function useSimulacro() {
  const [activo, setActivo] = useState(false);
  const [auto, setAuto] = useState(true);
  const [nivel, setNivel] = useState(NIVEL_INICIAL);
  const [historial, setHistorial] = useState([]);
  const nivelRef = useRef(NIVEL_INICIAL);

  const hora = () => new Date().toLocaleTimeString('es-DO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const moverA = useCallback((valor) => {
    const nuevo = Math.min(NIVEL_MAX, Math.max(NIVEL_MIN, Number(valor)));
    const antes = clasificarNivel(nivelRef.current);
    const despues = clasificarNivel(nuevo);
    nivelRef.current = nuevo;
    setNivel(nuevo);
    if (antes.clave !== despues.clave) {
      setHistorial((h) => [
        { hora: hora(), texto: `${despues.emoji} Nivel ${despues.nombre} (${nuevo.toFixed(2)} m)` },
        ...h,
      ].slice(0, 8));
    }
  }, []);

  // Sube el nivel solo mientras el simulacro esté activo y en modo automático
  useEffect(() => {
    if (!activo || !auto) return undefined;
    const id = setInterval(() => {
      if (nivelRef.current >= NIVEL_MAX) {
        setAuto(false);
        return;
      }
      moverA(nivelRef.current + PASO);
    }, INTERVALO_MS);
    return () => clearInterval(id);
  }, [activo, auto, moverA]);

  const iniciar = () => {
    nivelRef.current = NIVEL_INICIAL;
    setNivel(NIVEL_INICIAL);
    setHistorial([{ hora: hora(), texto: '▶️ Simulacro iniciado (nivel normal)' }]);
    setAuto(true);
    setActivo(true);
  };

  const detener = () => {
    setActivo(false);
    setAuto(false);
    setHistorial([]);
  };

  return {
    activo,
    auto,
    nivel,
    info: clasificarNivel(nivel),
    historial,
    iniciar,
    detener,
    moverA,
    setAuto,
  };
}
