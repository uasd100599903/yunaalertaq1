import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import IncidenciaCard from './components/IncidenciaCard';
import IncidenciaForm from './components/IncidenciaForm';
import RefugiosSection from './components/RefugiosSection';
import ReportesSection from './components/ReportesSection';
import ClimaSection from './components/ClimaSection';
import SimulacroSection from './components/SimulacroSection';
import BannerAlerta from './components/BannerAlerta';
import EditarRegistroModal from './components/EditarRegistroModal';
import { useSimulacro } from './hooks/useSimulacro';
import { API_URL } from './config';

function BotonVolver({ onClick }) {
  return (
    <button className="btn-volver" onClick={onClick}>
      ← Volver al Inicio
    </button>
  );
}

export default function App() {
  // 'home', 'incidencias', 'refugios', 'reportes', 'clima', 'simulacro'
  const [vistaActual, setVistaActual] = useState('home');
  const [incidencias, setIncidencias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [incidenciaEditando, setIncidenciaEditando] = useState(null);
  const [mensajeIncidencia, setMensajeIncidencia] = useState('');
  const simulacro = useSimulacro();

  // Cambia de vista y sube al inicio de la página
  const cambiarVista = (vista) => {
    setVistaActual(vista);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const obtenerIncidencias = async () => {
    try {
      setCargando(true);
      const res = await fetch(`${API_URL}/api/incidencias`);
      if (!res.ok) throw new Error('No se pudo obtener la información de las incidencias');
      const data = await res.json();
      setIncidencias(data.data || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerIncidencias();
  }, []);

  const handleIncidenciaAgregada = (nueva) => {
    setIncidencias([nueva, ...incidencias]);
  };

  const handleActualizarIncidencia = async (datos) => {
    const res = await fetch(`${API_URL}/api/incidencias/${incidenciaEditando.id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos)
    });
    const resultado = await res.json();
    if (!res.ok || !resultado.success) throw new Error(resultado.message || 'No se pudo actualizar la incidencia.');
    setIncidencias((actuales) => actuales.map((i) => i.id === resultado.data.id ? resultado.data : i));
    setIncidenciaEditando(null);
    setMensajeIncidencia('La incidencia se actualizó correctamente.');
    window.setTimeout(() => setMensajeIncidencia(''), 3500);
  };

  const camposEdicionIncidencia = [
    { nombre: 'comunidad', etiqueta: 'Comunidad o sector', requerido: true },
    { nombre: 'descripcion', etiqueta: 'Descripción de la situación', tipo: 'textarea', filas: 5, requerido: true, anchoCompleto: true },
    { nombre: 'severidad', etiqueta: 'Nivel de severidad', tipo: 'select', opciones: ['Baja', 'Media', 'Alta'], requerido: true },
    { nombre: 'estado', etiqueta: 'Estado de la incidencia', tipo: 'select', opciones: ['Activa', 'Atendiendo', 'Resuelto'], requerido: true }
  ];

  const handleEliminarIncidencia = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/incidencias/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setIncidencias(incidencias.filter(i => i.id !== id));
      }
    } catch (err) {
      console.error('Error al eliminar:', err);
    }
  };

  const incidenciasActivas = incidencias.filter(i => i.estado !== 'Resuelto').length;

  return (
    <div className="app-container">
      <Header vistaActual={vistaActual} cambiarVista={cambiarVista}>
        <BannerAlerta sim={simulacro} onVer={() => cambiarVista('simulacro')} />
      </Header>

      <main>
        {vistaActual === 'home' && (
          <HomeView
            cambiarVista={cambiarVista}
            incidenciasActivas={incidenciasActivas}
            cargandoIncidencias={cargando}
            sim={simulacro}
          />
        )}

        {vistaActual === 'incidencias' && (
          <div>
            <BotonVolver onClick={() => cambiarVista('home')} />
            <h2 className="seccion-titulo alerta">🚨 Reportes Ciudadanos de Incidencias</h2>
            <IncidenciaForm onIncidenciaAgregada={handleIncidenciaAgregada} />
            <h3 className="subtitulo">Incidencias Activas en el Sistema</h3>
            {mensajeIncidencia && <div className="estado-mensaje" role="status">{mensajeIncidencia}</div>}

            {cargando && <div className="estado-mensaje">Cargando incidencias desde el servidor...</div>}
            {error && <div className="estado-mensaje error">Error de conexión: {error}.</div>}

            {!cargando && !error && incidencias.length === 0 && (
              <p className="vacio">No hay incidencias registradas en este momento.</p>
            )}

            <div className="grid-tarjetas">
              {incidencias.map((inc) => (
                <IncidenciaCard
                  key={inc.id}
                  incidencia={inc}
                  onEliminar={handleEliminarIncidencia}
                  onEditar={setIncidenciaEditando}
                />
              ))}
            </div>
            <EditarRegistroModal
              titulo="Editar incidencia" registro={incidenciaEditando} campos={camposEdicionIncidencia}
              onGuardar={handleActualizarIncidencia} onCerrar={() => setIncidenciaEditando(null)} color="#DC2626"
            />
          </div>
        )}

        {vistaActual === 'refugios' && (
          <div>
            <BotonVolver onClick={() => cambiarVista('home')} />
            <RefugiosSection />
          </div>
        )}

        {vistaActual === 'reportes' && (
          <div>
            <BotonVolver onClick={() => cambiarVista('home')} />
            <ReportesSection />
          </div>
        )}

        {vistaActual === 'clima' && (
          <div>
            <BotonVolver onClick={() => cambiarVista('home')} />
            <ClimaSection />
          </div>
        )}

        {vistaActual === 'simulacro' && (
          <div>
            <BotonVolver onClick={() => cambiarVista('home')} />
            <SimulacroSection sim={simulacro} onIncidenciaAgregada={handleIncidenciaAgregada} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
