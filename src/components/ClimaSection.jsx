import { useState, useEffect, useCallback } from 'react';
import { PROVINCIAS } from '../data/provincias';
import { OPENWEATHER_API_KEY as API_KEY } from '../config';
console.log('VITE_OPENWEATHER_API_KEY:', import.meta.env.VITE_OPENWEATHER_API_KEY);

// Se usan solo cuando no hay API key o cuando la API no responde.
const DEMO = {
    'monsenor-nouel': {
        coord: { lat: 18.9369, lon: -70.4092 },
        main: { temp: 25.6, feels_like: 26.8, humidity: 89 },
        weather: [{ id: 501, description: 'lluvia moderada', icon: '10d' }],
        wind: { speed: 2.5 },
        rain: { '1h': 5.4 },
        clouds: { all: 92 },
    },
    'la-vega': {
        coord: { lat: 19.1322, lon: -70.3761 },
        main: { temp: 26.9, feels_like: 28.7, humidity: 85 },
        weather: [{ id: 500, description: 'lluvia ligera', icon: '10d' }],
        wind: { speed: 2.9 },
        rain: { '1h': 1.8 },
        clouds: { all: 80 },
    },
    'sanchez-ramirez': {
        coord: { lat: 19.0527, lon: -70.1494 },
        main: { temp: 26.1, feels_like: 27.0, humidity: 93 },
        weather: [{ id: 521, description: 'chubascos', icon: '09d' }],
        wind: { speed: 2.8 },
        rain: { '1h': 8.3 },
        clouds: { all: 100 },
    },
    'duarte': {
        coord: { lat: 19.1667, lon: -69.9167 },
        main: { temp: 27.4, feels_like: 30.1, humidity: 88 },
        weather: [{ id: 501, description: 'lluvia moderada', icon: '10d' }],
        wind: { speed: 3.1 },
        rain: { '1h': 4.2 },
        clouds: { all: 90 },
    },
    'samana': {
        coord: { lat: 19.2056, lon: -69.3369 },
        main: { temp: 29.0, feels_like: 32.2, humidity: 76 },
        weather: [{ id: 802, description: 'nubes dispersas', icon: '03d' }],
        wind: { speed: 5.2 },
        clouds: { all: 40 },
    },
};

// Estima el riesgo de inundación a partir de la lluvia y el tipo de clima.
// Es una estimación didáctica, no un pronóstico oficial.
function calcularRiesgo(clima) {
    const id = clima.weather?.[0]?.id ?? 800;
    const lluvia = clima.rain?.['1h'] ?? 0;
    const humedad = clima.main?.humidity ?? 0;
    if (lluvia >= 7 || (id >= 200 && id < 300)) return 'Alta';
    if (lluvia > 0 || (id >= 300 && id < 600) || humedad >= 90) return 'Media';
    return 'Baja';
}

// Consulta el clima actual de una provincia en OpenWeatherMap
async function obtenerClima(prov) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${prov.lat}&lon=${prov.lon}&appid=${API_KEY}&units=metric&lang=es`;
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(res.status === 401 ? 'API key inválida o todavía no activada' : `Error ${res.status} de OpenWeatherMap`);
    }
    return res.json();
}

const ORDEN_RIESGO = { Alta: 3, Media: 2, Baja: 1 };

// Caché en memoria: evita repetir las 5 consultas si el usuario entra y sale de la vista
// (el plan gratuito de OpenWeatherMap limita las llamadas por minuto).
const VIGENCIA_CACHE_MS = 2 * 60 * 1000;
let cache = { hora: 0, resultado: null };
let consultaEnCurso = null; // si ya hay una consulta en marcha, las demás esperan por ella

// Consulta las 5 provincias y devuelve { datos, modoDemo, aviso }
async function consultarProvincias() {
    const demo = (mensaje) => {
        const datos = {};
        PROVINCIAS.forEach((p) => { datos[p.id] = { ok: true, data: DEMO[p.id] }; });
        return { datos, modoDemo: true, aviso: mensaje };
    };

    if (!API_KEY) {
        return demo('Modo demostración: falta la API key de OpenWeatherMap. Copia .env.example a .env y agrega VITE_OPENWEATHER_API_KEY.');
    }

    const resultados = await Promise.allSettled(PROVINCIAS.map((p) => obtenerClima(p)));
    const datos = {};
    resultados.forEach((r, i) => {
        datos[PROVINCIAS[i].id] = r.status === 'fulfilled'
            ? { ok: true, data: r.value }
            : { ok: false, error: r.reason?.message || 'No se pudo consultar' };
    });

    if (Object.values(datos).some((d) => d.ok)) {
        return { datos, modoDemo: false, aviso: '' };
    }
    const motivo = Object.values(datos)[0]?.error;
    return demo(`No se pudo conectar con OpenWeatherMap (${motivo}). Mostrando datos de demostración.`);
}

export default function ClimaSection() {
    const [datos, setDatos] = useState({});
    const [cargando, setCargando] = useState(true);
    const [aviso, setAviso] = useState('');
    const [modoDemo, setModoDemo] = useState(false);
    const [actualizado, setActualizado] = useState(null);

    const cargar = useCallback(async (forzar = false) => {
        const vigente = cache.resultado && Date.now() - cache.hora < VIGENCIA_CACHE_MS;

        let resultado;
        let hora;
        if (!forzar && vigente) {
            resultado = cache.resultado;
            hora = cache.hora;
        } else {
            setCargando(true);
            if (!consultaEnCurso) {
                consultaEnCurso = consultarProvincias().finally(() => { consultaEnCurso = null; });
            }
            resultado = await consultaEnCurso;
            hora = Date.now();
            cache = { hora, resultado };
        }

        setDatos(resultado.datos);
        setModoDemo(resultado.modoDemo);
        setAviso(resultado.aviso);
        setActualizado(new Date(hora));
        setCargando(false);
    }, []);

    useEffect(() => {
        cargar();
        const id = setInterval(cargar, 10 * 60 * 1000); // se actualiza cada 10 minutos
        return () => clearInterval(id);
    }, [cargar]);

    // Provincia con mayor riesgo estimado
    const conRiesgo = PROVINCIAS
        .filter((p) => datos[p.id]?.ok)
        .map((p) => ({ prov: p, riesgo: calcularRiesgo(datos[p.id].data) }))
        .sort((a, b) => ORDEN_RIESGO[b.riesgo] - ORDEN_RIESGO[a.riesgo]);
    const mayor = conRiesgo[0];

    return (
        <div>
            <h2 className="seccion-titulo clima">🌦️ Clima en Tiempo Real — Cibao Nordeste</h2>

            {aviso && <div className="aviso-demo" role="status">⚠️ {aviso}</div>}

            <div className="clima-barra">
                <div>
                    {mayor && (
                        <p>
                            <strong>Mayor riesgo estimado ahora:</strong>{' '}
                            {mayor.prov.nombre} <span className={`badge ${mayor.riesgo}`}>{mayor.riesgo}</span>
                        </p>
                    )}
                    {actualizado && (
                        <p className="texto-suave">
                            Actualizado a las {actualizado.toLocaleTimeString('es-DO', { hour: '2-digit', minute: '2-digit' })}
                            {modoDemo ? ' · datos de demostración' : ' · fuente: OpenWeatherMap'}
                        </p>
                    )}
                </div>
                <button className="btn-enviar" onClick={() => cargar(true)} disabled={cargando}>
                    {cargando ? 'Actualizando...' : '🔄 Actualizar'}
                </button>
            </div>

            {cargando && Object.keys(datos).length === 0 && (
                <div className="estado-mensaje">Consultando el clima de las provincias...</div>
            )}

            <div className="clima-grid">
                {PROVINCIAS.map((prov) => {
                    const item = datos[prov.id];
                    if (!item) return null;

                    if (!item.ok) {
                        return (
                            <div key={prov.id} className="clima-card error">
                                <h3>{prov.nombre}</h3>
                                <p className="texto-suave">{prov.ciudad}</p>
                                <p>❌ {item.error}</p>
                            </div>
                        );
                    }

                    const c = item.data;
                    const riesgo = calcularRiesgo(c);
                    const lluvia = c.rain?.['1h'] ?? 0;
                    return (
                        <article key={prov.id} className={`clima-card riesgo-${riesgo}`}>
                            <div className="clima-cabecera">
                                <div>
                                    <h3>{prov.nombre}</h3>
                                    <p className="texto-suave">{prov.ciudad}</p>
                                </div>
                                <span className={`badge ${riesgo}`}>Riesgo {riesgo}</span>
                            </div>

                            <div className="clima-principal">
                                <img
                                    src={`https://openweathermap.org/img/wn/${c.weather[0].icon}@2x.png`}
                                    alt=""
                                    width="80"
                                    height="80"
                                />
                                <div>
                                    <p className="clima-temp">{Math.round(c.main.temp)}°C</p>
                                    <p className="clima-desc">{c.weather[0].description}</p>
                                </div>
                            </div>

                            <dl className="clima-datos">
                                <div><dt>Sensación</dt><dd>{Math.round(c.main.feels_like)}°C</dd></div>
                                <div><dt>Humedad</dt><dd>{c.main.humidity}%</dd></div>
                                <div><dt>Viento</dt><dd>{Math.round(c.wind.speed * 3.6)} km/h</dd></div>
                                <div><dt>Lluvia (1 h)</dt><dd>{lluvia} mm</dd></div>
                            </dl>
                        </article>
                    );
                })}
            </div>

            <p className="nota-pie">
                El riesgo de inundación es una estimación basada en la lluvia y el tipo de clima actual; no
                sustituye los boletines oficiales del COE, la Defensa Civil ni el INDOMET.
            </p>
        </div>
    );
}
