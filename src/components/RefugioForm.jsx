import { useState } from 'react';
import { API_URL } from '../config';
import { NOMBRES_PROVINCIAS } from '../data/provincias';

export default function RefugioForm({ onRefugioAgregado }) {
    const [nombre, setNombre] = useState('');
    const [comunidad, setComunidad] = useState('');
    const [provincia, setProvincia] = useState(NOMBRES_PROVINCIAS[0]);
    const [capacidad, setCapacidad] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (!nombre.trim() || !comunidad.trim() || !capacidad) {
        setErrorMsg('Por favor completa todos los campos obligatorios del refugio.');
        return;
        }

        try {
        const respuesta = await fetch(`${API_URL}/api/refugios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
            nombre, 
            comunidad, 
            provincia,
            capacidad: parseInt(capacidad) 
            })
        });

        const resultado = await respuesta.json();

        if (resultado.success) {
            // Limpiamos el formulario
            setNombre('');
            setComunidad('');
            setCapacidad('');
            // Avisamos al componente padre para que actualice la lista de refugios
            onRefugioAgregado(resultado.data);
        } else {
            setErrorMsg(resultado.message || 'Error al registrar el refugio.');
        }
        } catch (error) {
        console.error('Error de conexión:', error);
        setErrorMsg('No se pudo conectar con el servidor (API apagada).');
        }
    };

    return (
        <div className="form-contenedor" style={{ borderColor: '#002798' }}>
        <h3 style={{ color: '#002798' }}>⛺ Registrar Nuevo Centro de Refugio</h3>
        {errorMsg && <div className="estado-mensaje error" style={{ marginBottom: '15px', padding: '10px' }}>{errorMsg}</div>}
        
        <form onSubmit={handleSubmit}>
            <div className="form-grupo">
            <label htmlFor="nombreRefugio">Nombre del Centro / Escuela / Club:</label>
            <input 
                type="text" 
                id="nombreRefugio"
                placeholder="Ej: Escuela Primaria Juan Pablo Duarte..."
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            </div>

            <div className="form-grupo">
            <label htmlFor="comunidadRefugio">Comunidad o Sector:</label>
            <input 
                type="text" 
                id="comunidadRefugio"
                placeholder="Ej: San Francisco, Villa Riva..."
                value={comunidad}
                onChange={(e) => setComunidad(e.target.value)}
            />
            </div>

            <div className="form-grupo">
            <label htmlFor="provinciaRefugio">Provincia:</label>
            <select
                id="provinciaRefugio"
                value={provincia}
                onChange={(e) => setProvincia(e.target.value)}
            >
                {NOMBRES_PROVINCIAS.map((p) => <option key={p}>{p}</option>)}
            </select>
            </div>

            <div className="form-grupo">
            <label htmlFor="capacidadRefugio">Capacidad Máxima de Personas:</label>
            <input 
                type="number" 
                id="capacidadRefugio"
                min="1"
                placeholder="Ej: 150"
                value={capacidad}
                onChange={(e) => setCapacidad(e.target.value)}
            />
            </div>

            <button type="submit" className="btn-enviar" style={{ backgroundColor: '#002798' }}>
            Registrar Refugio Oficial
            </button>
        </form>
        </div>
    );
}