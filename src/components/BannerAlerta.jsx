// Barra fija que aparece en todas las vistas mientras el simulacro está activo.
export default function BannerAlerta({ sim, onVer }) {
    if (!sim.activo) return null;
    const { info, nivel } = sim;

    return (
        <div
            className={`banner-alerta nivel-${info.clave}`}
            style={{ backgroundColor: info.color }}
            role="alert"
        >
            <div className="banner-texto">
                <strong>{info.emoji} SIMULACRO · {info.nombre}</strong>
                <span>Río Yuna: {nivel.toFixed(2)} m — {info.mensaje}</span>
            </div>
            <div className="banner-acciones">
                <button onClick={onVer}>Ver simulacro</button>
                <button onClick={sim.detener}>Detener</button>
            </div>
        </div>
    );
}
