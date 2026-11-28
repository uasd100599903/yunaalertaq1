// Niveles de alerta del SIMULACRO de crecida del río Yuna.
// Los valores en metros son ficticios y solo sirven para el ejercicio de simulación.
export const NIVEL_MIN = 0;
export const NIVEL_MAX = 9;

export const NIVELES = [
  {
    clave: 'normal',
    nombre: 'Normal',
    desde: 0,
    color: '#10B981',
    emoji: '🟢',
    severidad: null,
    mensaje: 'El río Yuna se mantiene dentro de su cauce normal.',
    acciones: [
      'Mantente informado por los canales oficiales.',
      'Revisa tu plan familiar de emergencia y tu mochila de evacuación.',
    ],
    comunidades: [],
  },
  {
    clave: 'vigilancia',
    nombre: 'Vigilancia',
    desde: 3.5,
    color: '#F59E0B',
    emoji: '🟡',
    severidad: 'Baja',
    mensaje: 'El río sube de forma sostenida. Las autoridades inician el monitoreo.',
    acciones: [
      'Sigue los boletines del COE y la Defensa Civil.',
      'Prepara documentos, medicinas y agua potable.',
      'Evita acercarte a las orillas del río.',
    ],
    comunidades: ['Villa Riva (La Bajada)'],
  },
  {
    clave: 'alerta',
    nombre: 'Alerta',
    desde: 5,
    color: '#F97316',
    emoji: '🟠',
    severidad: 'Media',
    mensaje: 'Riesgo de desbordamiento. Se activan los planes de contingencia.',
    acciones: [
      'Ten lista tu evacuación: familia, mascotas y documentos.',
      'Evita transitar por caminos y puentes cercanos al río.',
      'Identifica el refugio más cercano con cupos disponibles.',
    ],
    comunidades: ['Villa Riva (La Bajada)', 'Bajo Yuna (Los Rieles)', 'Arenoso'],
  },
  {
    clave: 'alarma',
    nombre: 'Alarma roja',
    desde: 6.5,
    color: '#E53935',
    emoji: '🔴',
    severidad: 'Alta',
    mensaje: 'Desbordamiento inminente. Se ordena la evacuación de las zonas de riesgo.',
    acciones: [
      'Evacúa de inmediato hacia el refugio habilitado más cercano.',
      'No cruces corrientes de agua a pie ni en vehículo.',
      'Llama al 911 ante cualquier emergencia.',
    ],
    comunidades: ['Villa Riva (La Bajada)', 'Bajo Yuna (Los Rieles)', 'Arenoso', 'Pimentel'],
  },
];

export function clasificarNivel(metros) {
  let actual = NIVELES[0];
  for (const nivel of NIVELES) {
    if (metros >= nivel.desde) actual = nivel;
  }
  return actual;
}
