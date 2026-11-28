import { API_URL } from '../config';
import { useState, useEffect } from 'react';
import ReporteForm from './ReporteForm';
import EditarRegistroModal from './EditarRegistroModal';

export default function ReportesSection() {
    const [reportes, setReportes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [reporteEditando, setReporteEditando] = useState(null);
    const [mensaje, setMensaje] = useState('');

    const obtenerReportes = async () => {
        try {
        const res = await fetch(`${API_URL}/api/reportes`);
        if (!res.ok) throw new Error('Error al conectar con la API de reportes');
        const data = await res.json();
        setReportes(data.data || []);
        setCargando(false);
        } catch (err) {
        setError(err.message);
        setCargando(false);
        }
    };

    useEffect(() => {
        obtenerReportes();
    }, []);

    const handleReporteAgregado = (nuevoReporte) => {
        setReportes([nuevoReporte, ...reportes]);
    };

    const handleActualizarReporte = async (datos) => {
        const res = await fetch(`${API_URL}/api/reportes/${reporteEditando.id}`, {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos)
        });
        const resultado = await res.json();
        if (!res.ok || !resultado.success) throw new Error(resultado.message || 'No se pudo actualizar el reporte.');
        setReportes((actuales) => actuales.map((r) => r.id === resultado.data.id ? resultado.data : r));
        setReporteEditando(null);
        setMensaje('El reporte se actualizó correctamente.');
        window.setTimeout(() => setMensaje(''), 3500);
    };

    const camposEdicion = [
        { nombre: 'fuente', etiqueta: 'Fuente / medio', requerido: true },
        { nombre: 'titulo', etiqueta: 'Título', requerido: true, anchoCompleto: true },
        { nombre: 'resumen', etiqueta: 'Resumen', tipo: 'textarea', filas: 5, requerido: true, anchoCompleto: true },
        { nombre: 'urgencia', etiqueta: 'Nivel de urgencia', tipo: 'select', opciones: ['Baja', 'Media', 'Alta', 'Crítica'], requerido: true },
        { nombre: 'fecha', etiqueta: 'Fecha del reporte', requerido: true }
    ];

    const handleEliminarReporte = async (id) => {
        try {
        const res = await fetch(`${API_URL}/api/reportes/${id}`, {
            method: 'DELETE'
        });
        const data = await res.json();
        if (data.success) {
            setReportes(reportes.filter(r => r.id !== id));
        }
        } catch (err) {
        console.error('Error al eliminar reporte:', err);
        }
    };

    return (
        <div>
        <h2 className="seccion-titulo" style={{ backgroundColor: '#D97706' }}>📰 Actualidades y Reportajes Oficiales</h2>
        
        <ReporteForm onReporteAgregado={handleReporteAgregado} />
        {mensaje && <div className="estado-mensaje" role="status">{mensaje}</div>}

        <h3 style={{ color: '#92400E', marginTop: '30px' }}>Boletines y Notas de Prensa Recientes</h3>

        {cargando && <div className="estado-mensaje">Cargando reportajes oficiales...</div>}
        {error && <div className="estado-mensaje error">Error: {error}. Asegúrate de que el servidor de Node.js esté encendido.</div>}

        {!cargando && !error && reportes.length === 0 && (
            <p style={{ textAlign: 'center', color: '#64748B' }}>No hay reportes registrados en este momento.</p>
        )}

        <div className="grid-tarjetas">
            {reportes.map((rep) => (
            <div key={rep.id} className="tarjeta" style={{ borderColor: '#F59E0B' }}>
                <div>
                <span className="badge" style={{ backgroundColor: '#D97706' }}>{rep.fuente}</span>
                <h3>📢 {rep.titulo}</h3>
                <p>{rep.resumen}</p>
                <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '10px' }}>
                    <strong>Fecha:</strong> {rep.fecha || 'Reciente'} | <strong>Urgencia:</strong> {rep.urgencia}
                </p>
                </div>
                
                <div className="acciones-tarjeta">
                    <button type="button" className="btn-editar" onClick={() => setReporteEditando(rep)}>✏️ Editar reporte</button>
                    <button className="btn-eliminar" onClick={() => handleEliminarReporte(rep.id)}>🗑️ Eliminar Reporte</button>
                </div>
            </div>
            ))}
        </div>
        <EditarRegistroModal
            titulo="Editar reporte oficial" registro={reporteEditando} campos={camposEdicion}
            onGuardar={handleActualizarReporte} onCerrar={() => setReporteEditando(null)} color="#D97706"
        />
        </div>
    );
}
