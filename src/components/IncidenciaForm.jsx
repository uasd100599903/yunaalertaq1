import { API_URL } from '../config';
import { useState } from 'react';

export default function IncidenciaForm({ onIncidenciaAgregada }) {
    const [comunidad, setComunidad] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [severidad, setSeveridad] = useState('Media');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (!comunidad.trim() || !descripcion.trim()) {
        setErrorMsg('Por favor completa todos los campos obligatorios.');
        return;
        }

        try {
        const respuesta = await fetch(`${API_URL}/api/incidencias`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ comunidad, descripcion, severidad })
        });

        const resultado = await respuesta.json();

        if (resultado.success) {
            // Limpiamos el formulario
            setComunidad('');
            setDescripcion('');
            setSeveridad('Media');
            // Avisamos al componente padre para que recargue la lista automáticamente
            onIncidenciaAgregada(resultado.data);
        } else {
            setErrorMsg(resultado.message || 'Error al registrar la incidencia.');
        }
        } catch (error) {
        console.error('Error de conexión:', error);
        setErrorMsg('No se pudo conectar con el servidor (API apagada).');
        }
    };

    return (
        <div className="form-contenedor">
        <h3>🚨 Registrar Nueva Incidencia o Emergencia</h3>
        {errorMsg && <div className="estado-mensaje error" style={{ marginBottom: '15px', padding: '10px' }}>{errorMsg}</div>}
        
        <form onSubmit={handleSubmit}>
            <div className="form-grupo">
            <label htmlFor="comunidad">Comunidad o Sector:</label>
            <input 
                type="text" 
                id="comunidad"
                placeholder="Ej: San Francisco de Macorís, Villa Riva..."
                value={comunidad}
                onChange={(e) => setComunidad(e.target.value)}
            />
            </div>

            <div className="form-grupo">
            <label htmlFor="descripcion">Descripción de la Situación:</label>
            <textarea 
                id="descripcion"
                rows="3"
                placeholder="Ej: Crecida del río Yuna afectando la carretera principal..."
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
            ></textarea>
            </div>

            <div className="form-grupo">
            <label htmlFor="severidad">Nivel de Severidad:</label>
            <select 
                id="severidad"
                value={severidad}
                onChange={(e) => setSeveridad(e.target.value)}
            >
                <option value="Baja">Baja</option>
                <option value="Media">Media</option>
                <option value="Alta">Alta</option>
            </select>
            </div>

            <button type="submit" className="btn-enviar">
            Enviar Reporte Ciudadano
            </button>
        </form>
        </div>
    );
}
