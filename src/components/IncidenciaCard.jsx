export default function IncidenciaCard({ incidencia, onEliminar, onEditar }) {
    return (
        <div className={`tarjeta severidad-${incidencia.severidad}`}>
            <div>
                <span className={`badge ${incidencia.severidad}`}>{incidencia.severidad}</span>
                <h3>📍 {incidencia.comunidad}</h3>
                <p>{incidencia.descripcion}</p>
                <p style={{ fontSize: '0.85rem', color: '#64748B' }}>
                    <strong>Estado:</strong> {incidencia.estado || 'Activa'}
                </p>
            </div>
            <div className="acciones-tarjeta">
                <button type="button" className="btn-editar" onClick={() => onEditar(incidencia)}>✏️ Editar incidencia</button>
                <button type="button" className="btn-eliminar" onClick={() => onEliminar(incidencia.id)}>🗑️ Eliminar Reporte</button>
            </div>
        </div>
    );
}

