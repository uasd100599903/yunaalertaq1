const BOTONES = [
    { vista: 'home', texto: '🏠 Inicio' },
    { vista: 'incidencias', texto: '🚨 Incidencias' },
    { vista: 'refugios', texto: '⛺ Centros de Refugio' },
    { vista: 'reportes', texto: '📰 Reportes Oficiales' },
    { vista: 'clima', texto: '🌦️ Clima' },
    { vista: 'simulacro', texto: '📡 Simulacro' },
];

// "children" recibe el banner de alerta, para que quede pegado debajo del menú
export default function Header({ vistaActual, cambiarVista, children }) {
    return (
        <>
        <header>
            <img 
            src="/imagenes/Logo.png" 
            alt="Logo YunaAlerta, Información que protege." 
            onError={(e) => e.target.style.display = 'none'} 
            />
            <h1>YunaAlerta</h1>
            <p><strong>Región:</strong> Cibao Nordeste</p>
            <p className="descripcion">
            Para informarte sobre todos los acontecimientos relacionados con el Yuna a tiempo real y sin retrasos.<br />
            Información sobre rescates, refugios, novedades, noticias, reportajes y más, todo en el mismo lugar.
            </p>
        </header>

        <div className="sticky-top">
            <nav aria-label="Navegación principal">
                <ul>
                {BOTONES.map((b) => (
                    <li key={b.vista}>
                    <button
                        className={vistaActual === b.vista ? 'activo' : ''}
                        aria-current={vistaActual === b.vista ? 'page' : undefined}
                        onClick={() => cambiarVista(b.vista)}
                    >
                        {b.texto}
                    </button>
                    </li>
                ))}
                </ul>
            </nav>
            {children}
        </div>
        </>
    );
}
