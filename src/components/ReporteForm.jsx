import { API_URL } from '../config';
import { useState } from 'react';

export default function ReporteForm({ onReporteAgregado }) {
    const [fuente, setFuente] = useState('');
    const [titulo, setTitulo] = useState('');
    const [resumen, setResumen] = useState('');
    const [urgencia, setUrgencia] = useState('Media');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (!fuente.trim() || !titulo.trim() || !resumen.trim()) {
        setErrorMsg('Por favor completa los campos obligatorios: fuente, título y resumen.');
        return;
        }

        try {
        const respuesta = await fetch(`${API_URL}/api/reportes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fuente, titulo, resumen, urgencia })
        });

        const resultado = await respuesta.json();

        if (resultado.success) {
            setFuente('');
            setTitulo('');
            setResumen('');
            setUrgencia('Media');
            onReporteAgregado(resultado.data);
        } else {
            setErrorMsg(resultado.message || 'Error al registrar el reporte.');
        }
        } catch (error) {
        console.error('Error de conexión:', error);
        setErrorMsg('No se pudo conectar con el servidor (API apagada).');
        }
    };

    return (
        <div className="form-contenedor" style={{ borderColor: '#F59E0B' }}>
        <h3 style={{ color: '#92400E' }}>📰 Registrar Nuevo Reportaje o Boletín Oficial</h3>
        {errorMsg && <div className="estado-mensaje error" style={{ marginBottom: '15px', padding: '10px' }}>{errorMsg}</div>}
        
        <form onSubmit={handleSubmit}>
            <div className="form-grupo">
            <label htmlFor="fuente">Fuente / Medio:</label>
            <input 
                type="text" 
                id="fuente"
                placeholder="Ej: Defensa Civil, SIN, Listín Diario..."
                value={fuente}
                onChange={(e) => setFuente(e.target.value)}
            />
            </div>

            <div className="form-grupo">
            <label htmlFor="titulo">Título de la Noticia / Boletín:</label>
            <input 
                type="text" 
                id="titulo"
                placeholder="Ej: COE amplía alerta amarilla..."
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
            />
            </div>

            <div className="form-grupo">
            <label htmlFor="resumen">Resumen de los Hechos:</label>
            <textarea 
                id="resumen"
                rows="3"
                placeholder="Breve descripción del comunicado o situación..."
                value={resumen}
                onChange={(e) => setResumen(e.target.value)}
            ></textarea>
            </div>

            <div className="form-grupo">
            <label htmlFor="urgencia">Nivel de Urgencia:</label>
            <select 
                id="urgencia"
                value={urgencia}
                onChange={(e) => setUrgencia(e.target.value)}
            >
                <option value="Baja">Baja</option>
                <option value="Media">Media</option>
                <option value="Alta">Alta</option>
                <option value="Crítica">Crítica</option>
            </select>
            </div>

            <button type="submit" className="btn-enviar" style={{ backgroundColor: '#D97706' }}>
            Publicar Reporte Oficial
            </button>
        </form>
        </div>
    );
}
