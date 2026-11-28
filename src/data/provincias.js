// Provincias de la región Cibao Nordeste y la cuenca del Yuna, con las coordenadas
// de su ciudad principal. Se usan para consultar el clima en OpenWeatherMap.
export const PROVINCIAS = [
    {
        id: 'monsenor-nouel',
        nombre: 'Monseñor Nouel',
        ciudad: 'Bonao (Cuenca Alta)',
        lat: 18.9369,
        lon: -70.4092,
    },
    {
        id: 'la-vega',
        nombre: 'La Vega',
        ciudad: 'Jima Abajo / Rincón',
        lat: 19.1322,
        lon: -70.3761,
    },
    {
        id: 'sanchez-ramirez',
        nombre: 'Sánchez Ramírez',
        ciudad: 'Cotuí / Presa de Hatillo',
        lat: 19.0527,
        lon: -70.1494,
    },
    {
        id: 'duarte',
        nombre: 'Duarte',
        ciudad: 'Villa Riva / Bajo Yuna',
        lat: 19.1667,
        lon: -69.9167,
    },
    {
        id: 'samana',
        nombre: 'Samaná',
        ciudad: 'Desembocadura Bahía de Samaná',
        lat: 19.2056,
        lon: -69.3369,
    },
];

export const NOMBRES_PROVINCIAS = PROVINCIAS.map((p) => p.nombre);
