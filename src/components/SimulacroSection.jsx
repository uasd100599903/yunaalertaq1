import { useState, useEffect } from 'react';
import { API_URL } from '../config';
import { NIVELES, NIVEL_MAX } from '../data/niveles';

const COMUNIDADES = [
    'Villa Riva (La Bajada)',
    'Bajo Yuna (Los Rieles)',
    'Arenoso',
    'Pimentel',
    'San Francisco de Macorís',
    'Cotuí',
];

export default function SimulacroSection({ sim, onIncidenciaAgregada }) {
    const { info, nivel, activo, auto } = sim;
    const [refugios, setRefugios] = useState([]);
    const [comunidad, setComunidad] = useState(COMUNIDADES[0]);
    const [mensaje, setMensaje] = useState(null);

    // Refugios con más cupos libres, para recomendar adónde evacuar
    useEffect(() => {
        let cancelado = false;
        fetch(`${API_URL}/api/refugios`)
            .then((res) => res.json())
            .then((data) => { if (!cancelado) setRefugios(data.data || []); })
            .catch(() => { if (!cancelado) setRefugios([]); });
        return () => { cancelado = true; };
    }, []);

    const recomendados = refugios
        .map((r) => ({ ...r, libres: r.capacidad - (r.ocupacionActual || 0) }))
        .filter((r) => r.libres > 0)
        .sort((a, b) => b.libres - a.libres)
        .slice(0, 4);

    const porcentaje = (nivel / NIVEL_MAX) * 100;

    const registrarIncidencia = async () => {
        setMensaje(null);
        try {
            const res = await fetch(`${API_URL}/api/incidencias`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    comunidad,
                    descripcion: `[SIMULACRO] ${info.mensaje} Nivel del río: ${nivel.toFixed(1)} m.`,
                    severidad: info.severidad,
                }),
            });
            const resultado = await res.json();
            if (resultado.success) {
                onIncidenciaAgregada(resultado.data);
                setMensaje({ tipo: 'ok', texto: 'Incidencia simulada registrada. Puedes verla (y eliminarla) en la sección Incidencias.' });
            } else {
                setMensaje({ tipo: 'error', texto: resultado.message || 'No se pudo registrar la incidencia.' });
            }
        } catch {
            setMensaje({ tipo: 'error', texto: 'No se pudo conectar con el servidor (API apagada).' });
        }
    };

    return (
        <div>
            <h2 className="seccion-titulo simulacro">📡 Simulación de Alerta por Crecida del Yuna</h2>

            <div className="aviso-demo">
                🧪 Esto es un <strong>ejercicio de simulación</strong>. Los niveles del río son ficticios y no
                representan una alerta real. Para información oficial consulta al COE y a la Defensa Civil.
            </div>

            <div className="simulador-grid">
                {/* Panel de control + medidor */}
                <section className="panel">
                    <h3>Nivel del río Yuna</h3>

                    <div className="nivel-grande" style={{ color: info.color }}>
                        {nivel.toFixed(2)} <small>m</small>
                    </div>

                    <div className="gauge" aria-hidden="true">
                        <div className="gauge-relleno" style={{ width: `${porcentaje}%`, backgroundColor: info.color }} />
                        {NIVELES.slice(1).map((n) => (
                            <span key={n.clave} className="gauge-marca" style={{ left: `${(n.desde / NIVEL_MAX) * 100}%` }}>
                                <i>{n.desde} m</i>
                            </span>
                        ))}
                    </div>

                    <label htmlFor="slider-nivel" className="slider-label">Ajustar nivel manualmente</label>
                    <input
                        id="slider-nivel"
                        type="range"
                        min="0"
                        max={NIVEL_MAX}
                        step="0.25"
                        value={nivel}
                        disabled={!activo}
                        onChange={(e) => { sim.setAuto(false); sim.moverA(e.target.value); }}
                    />

                    <div className="controles">
                        {!activo ? (
                            <button className="btn-enviar" onClick={sim.iniciar}>▶️ Iniciar simulacro</button>
                        ) : (
                            <>
                                <button className="btn-enviar" onClick={() => sim.setAuto(!auto)} disabled={nivel >= NIVEL_MAX}>
                                    {auto ? '⏸️ Pausar subida' : '▶️ Reanudar subida'}
                                </button>
                                <button className="btn-secundario" onClick={sim.iniciar}>🔄 Reiniciar</button>
                                <button className="btn-peligro" onClick={sim.detener}>⏹️ Detener</button>
                            </>
                        )}
                    </div>

                    {activo && (
                        <div className="saltos">
                            <span>Ir directo a:</span>
                            {NIVELES.map((n) => (
                                <button
                                    key={n.clave}
                                    className="chip"
                                    onClick={() => { sim.setAuto(false); sim.moverA(n.desde === 0 ? 2 : n.desde); }}
                                >
                                    {n.emoji} {n.nombre}
                                </button>
                            ))}
                        </div>
                    )}
                </section>

                {/* Estado actual y recomendaciones */}
                <section className="panel" style={{ borderTopColor: info.color }}>
                    <h3>{info.emoji} Estado: {info.nombre}</h3>
                    <p className="estado-texto">{info.mensaje}</p>

                    <h4>Qué hacer ahora</h4>
                    <ul className="acciones-lista">
                        {info.acciones.map((a) => <li key={a}>{a}</li>)}
                    </ul>

                    <h4>Comunidades en riesgo</h4>
                    {info.comunidades.length === 0 ? (
                        <p className="texto-suave">Ninguna por el momento.</p>
                    ) : (
                        <ul className="etiquetas">
                            {info.comunidades.map((c) => <li key={c}>📍 {c}</li>)}
                        </ul>
                    )}
                </section>
            </div>

            <div className="simulador-grid">
                <section className="panel">
                    <h3>⛺ Refugios recomendados</h3>
                    {recomendados.length === 0 ? (
                        <p className="texto-suave">No hay refugios con cupos disponibles (o el servidor está apagado).</p>
                    ) : (
                        <ul className="lista-refugios">
                            {recomendados.map((r) => (
                                <li key={r.id}>
                                    <strong>{r.nombre}</strong>
                                    <span>{r.comunidad} · {r.libres} cupos libres</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="panel">
                    <h3>🕒 Línea de tiempo</h3>
                    {sim.historial.length === 0 ? (
                        <p className="texto-suave">Inicia el simulacro para ver los eventos.</p>
                    ) : (
                        <ul className="historial">
                            {sim.historial.map((e, i) => (
                                <li key={`${e.hora}-${i}`}><time>{e.hora}</time> {e.texto}</li>
                            ))}
                        </ul>
                    )}

                    {activo && info.severidad && (
                        <div className="registrar">
                            <label htmlFor="comunidad-sim">Registrar como incidencia simulada en:</label>
                            <div className="fila-registrar">
                                <select id="comunidad-sim" value={comunidad} onChange={(e) => setComunidad(e.target.value)}>
                                    {COMUNIDADES.map((c) => <option key={c}>{c}</option>)}
                                </select>
                                <button className="btn-enviar" onClick={registrarIncidencia}>Registrar</button>
                            </div>
                            {mensaje && <p className={`msg-${mensaje.tipo}`}>{mensaje.texto}</p>}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
