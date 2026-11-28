import { useState, useEffect } from 'react';
import { API_URL } from '../config';

export default function HomeView({ cambiarVista, incidenciasActivas, cargandoIncidencias, sim }) {
    const [refugios, setRefugios] = useState([]);

    // Para el resumen de la portada: refugios habilitados y cupos libres
    useEffect(() => {
        let cancelado = false;
        fetch(`${API_URL}/api/refugios`)
            .then((res) => res.json())
            .then((data) => { if (!cancelado) setRefugios(data.data || []); })
            .catch(() => { if (!cancelado) setRefugios([]); });
        return () => { cancelado = true; };
    }, []);

    const cuposLibres = refugios.reduce((total, r) => total + Math.max(0, r.capacidad - (r.ocupacionActual || 0)), 0);

    return (
        <div>
        {/* Resumen rápido del sistema */}
        <section className="resumen-grid" aria-label="Resumen del sistema">
            <div className="stat">
                <span className="stat-icono">🚨</span>
                <strong>{cargandoIncidencias ? '…' : incidenciasActivas}</strong>
                <span>Incidencias activas</span>
            </div>
            <div className="stat">
                <span className="stat-icono">⛺</span>
                <strong>{refugios.length}</strong>
                <span>Refugios habilitados</span>
            </div>
            <div className="stat">
                <span className="stat-icono">🛏️</span>
                <strong>{cuposLibres}</strong>
                <span>Cupos libres</span>
            </div>
            <div className="stat" style={{ borderTopColor: sim.activo ? sim.info.color : undefined }}>
                <span className="stat-icono">{sim.activo ? sim.info.emoji : '🟢'}</span>
                <strong>{sim.activo ? sim.info.nombre : 'Sin simulacro'}</strong>
                <span>{sim.activo ? `Río Yuna: ${sim.nivel.toFixed(2)} m` : 'Estado de la simulación'}</span>
            </div>
        </section>

        {/* Sección de Módulos Principales */}
        <section id="usuarios">
            <h2>Módulos Principales del Sistema</h2>
            <ul className="usuario_ul">
            
            {/* 1. Incidencias */}
            <li className="usuario_il" onClick={() => cambiarVista('incidencias')}>
                <div>
                <h3>🚨 Incidencias y Emergencias</h3>
                <img 
                    src="/imagenes/Ciudadano.webp" 
                    alt="Ciudadanos afectados por desbordamiento del rio" 
                    onError={(e) => e.target.src = 'https://placehold.co/400x220/002798/FFF?text=Incidencias'}
                />
                </div>
                <p>
                Registra y visualiza inundaciones, carreteras bloqueadas y situaciones en tiempo real.
                </p>
            </li>

            {/* 2. Refugios */}
            <li className="usuario_il" onClick={() => cambiarVista('refugios')}>
                <div>
                <h3>⛺ Centros de Refugio</h3>
                <img 
                    src="/imagenes/Refugio.jpg" 
                    alt="Grupo de personas frente a uno de los refugios" 
                    onError={(e) => e.target.src = 'https://placehold.co/400x220/2FA7FF/FFF?text=Refugios'}
                />
                </div>
                <p>
                Consulta albergues disponibles, capacidad y ocupación actual para la población.
                </p>
            </li>

            {/* 3. Reportes Oficiales */}
            <li className="usuario_il" onClick={() => cambiarVista('reportes')}>
                <div>
                <h3>📰 Reportes Oficiales</h3>
                <img 
                    src="/imagenes/Autoridad.jpeg" 
                    alt="Autoridades de protección civil y rescate" 
                    onError={(e) => e.target.src = 'https://placehold.co/400x220/0057B8/FFF?text=Reportes'}
                />
                </div>
                <p>
                Boletines de organismos de socorro, notas de prensa y avisos oficiales de la región.
                </p>
            </li>

            {/* 4. Clima */}
            <li className="usuario_il" onClick={() => cambiarVista('clima')}>
                <div>
                <h3>🌦️ Clima en Tiempo Real</h3>
                <div className="card-visual clima" aria-hidden="true">🌧️</div>
                </div>
                <p>
                Temperatura, lluvia y riesgo estimado de inundación por provincia, con datos de OpenWeatherMap.
                </p>
            </li>

            {/* 5. Simulacro */}
            <li className="usuario_il" onClick={() => cambiarVista('simulacro')}>
                <div>
                <h3>📡 Simulación de Alerta</h3>
                <img 
                    src="/imagenes/Rescate.jpeg" 
                    alt="Equipo de rescate durante una emergencia" 
                    onError={(e) => e.target.src = 'https://placehold.co/400x220/E53935/FFF?text=Simulacro'}
                />
                </div>
                <p>
                Practica cómo reaccionar: simula la crecida del Yuna y mira los niveles de alerta y qué hacer.
                </p>
            </li>

            </ul>
        </section>

        {/* Sección Informativa / Funcionalidades */}
        
        </div>
    );
}
