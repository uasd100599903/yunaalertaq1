import { useState, useEffect } from 'react';
import RefugioForm from './RefugioForm';
import { API_URL } from '../config';
import { NOMBRES_PROVINCIAS } from '../data/provincias';
import EditarRegistroModal from './EditarRegistroModal';

// Calcula el estado real de un refugio según su ocupación
function estadoRefugio(r) {
    if (r.estado === 'Cerrado') return { texto: 'Cerrado', clase: 'cerrado', nivel: 'alto' };
    const pct = r.capacidad > 0 ? (r.ocupacionActual || 0) / r.capacidad : 0;
    if (pct >= 1) return { texto: 'Lleno', clase: 'lleno', nivel: 'alto' };
    if (pct >= 0.8) return { texto: 'Casi lleno', clase: 'casi', nivel: 'medio' };
    return { texto: 'Disponible', clase: 'disponible', nivel: 'bajo' };
}

export default function RefugiosSection() {
    const [refugios, setRefugios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [provincia, setProvincia] = useState('Todas');
    const [busqueda, setBusqueda] = useState('');
    const [soloDisponibles, setSoloDisponibles] = useState(false);
    const [refugioEditando, setRefugioEditando] = useState(null);
    const [mensaje, setMensaje] = useState('');

    // Función para obtener los refugios de la API
    const obtenerRefugios = async () => {
        try {
        const res = await fetch(`${API_URL}/api/refugios`);
        if (!res.ok) throw new Error('Error al conectar con la API de refugios');
        const data = await res.json();
        setRefugios(data.data || []);
        setCargando(false);
        } catch (err) {
        setError(err.message);
        setCargando(false);
        }
    };

    useEffect(() => {
        obtenerRefugios();
    }, []);

    // Función para agregar el nuevo refugio al estado local sin recargar
    const handleRefugioAgregado = (nuevoRefugio) => {
        setRefugios([nuevoRefugio, ...refugios]);
    };

    const handleActualizarRefugio = async (datos) => {
        const respuesta = await fetch(`${API_URL}/api/refugios/${refugioEditando.id}`, {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos)
        });
        const resultado = await respuesta.json();
        if (!respuesta.ok || !resultado.success) throw new Error(resultado.message || 'No se pudo actualizar el refugio.');
        setRefugios((actuales) => actuales.map((r) => r.id === resultado.data.id ? resultado.data : r));
        setRefugioEditando(null);
        setMensaje('Los datos del refugio se actualizaron correctamente.');
        window.setTimeout(() => setMensaje(''), 3500);
    };

    const camposEdicion = [
        { nombre: 'nombre', etiqueta: 'Nombre del refugio', requerido: true },
        { nombre: 'comunidad', etiqueta: 'Comunidad o sector', requerido: true },
        { nombre: 'provincia', etiqueta: 'Provincia', tipo: 'select', opciones: NOMBRES_PROVINCIAS, requerido: true },
        { nombre: 'capacidad', etiqueta: 'Capacidad máxima', tipo: 'number', min: 1, entero: true, requerido: true },
        { nombre: 'ocupacionActual', etiqueta: 'Ocupación actual', tipo: 'number', min: 0, entero: true, requerido: true },
        { nombre: 'estado', etiqueta: 'Estado administrativo', tipo: 'select', opciones: ['Disponible', 'Cerrado'], requerido: true }
    ];

    const texto = busqueda.trim().toLowerCase();
    const visibles = refugios.filter((r) => {
        if (provincia !== 'Todas' && r.provincia !== provincia) return false;
        if (soloDisponibles && estadoRefugio(r).clase !== 'disponible') return false;
        if (texto && !`${r.nombre} ${r.comunidad}`.toLowerCase().includes(texto)) return false;
        return true;
    });

    const cuposLibres = visibles.reduce((t, r) => t + Math.max(0, r.capacidad - (r.ocupacionActual || 0)), 0);

    return (
        <div>
        <h2 className="seccion-titulo">⛺ Gestión y Consulta de Centros de Refugio</h2>
        
        {/* Formulario funcional para registrar refugios (POST) */}
        <RefugioForm onRefugioAgregado={handleRefugioAgregado} />

        <h3 className="subtitulo">Refugios Habilitados en la Región</h3>

        {mensaje && <div className="estado-mensaje" role="status">{mensaje}</div>}

        {/* Filtros */}
        <div className="filtros">
            <div className="filtro">
            <label htmlFor="buscar-refugio">Buscar</label>
            <input
                id="buscar-refugio"
                type="search"
                placeholder="Nombre o comunidad..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />
            </div>
            <div className="filtro">
            <label htmlFor="provincia-refugio">Provincia</label>
            <select id="provincia-refugio" value={provincia} onChange={(e) => setProvincia(e.target.value)}>
                <option>Todas</option>
                {NOMBRES_PROVINCIAS.map((p) => <option key={p}>{p}</option>)}
            </select>
            </div>
            <label className="filtro-check">
            <input type="checkbox" checked={soloDisponibles} onChange={(e) => setSoloDisponibles(e.target.checked)} />
            Solo con cupos disponibles
            </label>
        </div>

        {!cargando && !error && (
            <p className="conteo">
            Mostrando <strong>{visibles.length}</strong> de {refugios.length} refugios · <strong>{cuposLibres}</strong> cupos libres
            </p>
        )}

        {cargando && <div className="estado-mensaje">Cargando centros de refugio oficiales...</div>}
        {error && <div className="estado-mensaje error">Error: {error}. Asegúrate de que el servidor de Node.js esté encendido en el puerto 3000.</div>}

        {!cargando && !error && visibles.length === 0 && (
            <p className="vacio">No hay refugios que coincidan con la búsqueda.</p>
        )}

        <div className="grid-tarjetas">
            {visibles.map((refugio) => {
            const estado = estadoRefugio(refugio);
            const ocupados = refugio.ocupacionActual || 0;
            const pct = refugio.capacidad > 0 ? Math.min(100, Math.round((ocupados / refugio.capacidad) * 100)) : 0;
            const libres = Math.max(0, refugio.capacidad - ocupados);
            return (
            <div key={refugio.id} className="tarjeta refugio">
                <div>
                <span className={`badge estado-${estado.clase}`}>{estado.texto}</span>
                <h3>🏫 {refugio.nombre}</h3>
                <p><strong>Comunidad:</strong> {refugio.comunidad}{refugio.provincia ? ` (${refugio.provincia})` : ''}</p>
                <p><strong>Capacidad Total:</strong> {refugio.capacidad} personas</p>
                <p><strong>Ocupación Actual:</strong> {ocupados} personas</p>

                <div
                    className="barra-ocupacion"
                    role="progressbar"
                    aria-valuenow={pct}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-label={`Ocupación de ${refugio.nombre}`}
                >
                    <div className={`relleno ${estado.nivel}`} style={{ width: `${pct}%` }} />
                </div>
                <p className="cupos"><strong>{libres}</strong> cupos libres · {pct}% ocupado</p>
                </div>
                <div className="acciones-tarjeta">
                    <button type="button" className="btn-editar" onClick={() => setRefugioEditando(refugio)}>✏️ Editar refugio</button>
                </div>
            </div>
            );
            })}
        </div>
        <EditarRegistroModal
            titulo="Editar centro de refugio" registro={refugioEditando} campos={camposEdicion}
            onGuardar={handleActualizarRefugio} onCerrar={() => setRefugioEditando(null)} color="#002798"
        />
        </div>
    );
}
