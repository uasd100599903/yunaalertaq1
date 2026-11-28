import { useEffect, useState } from 'react';

/** Modal reutilizable para editar registros de las distintas secciones. */
export default function EditarRegistroModal({ titulo, registro, campos, onGuardar, onCerrar, color = '#2563EB' }) {
    const [valores, setValores] = useState({});
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (registro) {
            const iniciales = {};
            campos.forEach((campo) => { iniciales[campo.nombre] = registro[campo.nombre] ?? ''; });
            setValores(iniciales);
            setError('');
        }
    }, [registro, campos]);

    if (!registro) return null;

    const cambiar = (nombre, valor) => setValores((actuales) => ({ ...actuales, [nombre]: valor }));

    const enviar = async (e) => {
        e.preventDefault();
        setError('');
        for (const campo of campos) {
            if (campo.requerido && String(valores[campo.nombre] ?? '').trim() === '') {
                setError(`El campo ${campo.etiqueta.toLowerCase()} es obligatorio.`);
                return;
            }
            if (campo.tipo === 'number' && valores[campo.nombre] !== '') {
                const numero = Number(valores[campo.nombre]);
                if (!Number.isFinite(numero) || numero < (campo.min ?? 0) || (campo.entero && !Number.isInteger(numero))) {
                    setError(`Revisa el valor del campo ${campo.etiqueta.toLowerCase()}.`);
                    return;
                }
            }
        }

        const datos = { ...valores };
        campos.filter((campo) => campo.tipo === 'number').forEach((campo) => {
            datos[campo.nombre] = Number(datos[campo.nombre]);
        });

        try {
            setGuardando(true);
            await onGuardar(datos);
        } catch (err) {
            setError(err.message || 'No fue posible guardar los cambios.');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget && !guardando) onCerrar(); }}>
            <section className="modal-edicion" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-edicion">
                <header className="modal-edicion-header" style={{ borderTopColor: color }}>
                    <div>
                        <span className="modal-eyebrow">YUNA · Gestión de registros</span>
                        <h2 id="titulo-modal-edicion">{titulo}</h2>
                    </div>
                    <button type="button" className="modal-cerrar" onClick={onCerrar} disabled={guardando} aria-label="Cerrar ventana">×</button>
                </header>
                <form onSubmit={enviar}>
                    <div className="modal-edicion-campos">
                        {campos.map((campo) => (
                            <div className={`form-grupo ${campo.anchoCompleto ? 'campo-completo' : ''}`} key={campo.nombre}>
                                <label htmlFor={`editar-${campo.nombre}`}>{campo.etiqueta}{campo.requerido ? ' *' : ''}</label>
                                {campo.tipo === 'select' ? (
                                    <select id={`editar-${campo.nombre}`} value={valores[campo.nombre] ?? ''} onChange={(e) => cambiar(campo.nombre, e.target.value)} required={campo.requerido}>
                                        {campo.opciones.map((opcion) => <option key={opcion} value={opcion}>{opcion}</option>)}
                                    </select>
                                ) : campo.tipo === 'textarea' ? (
                                    <textarea id={`editar-${campo.nombre}`} rows={campo.filas || 4} value={valores[campo.nombre] ?? ''} onChange={(e) => cambiar(campo.nombre, e.target.value)} required={campo.requerido} />
                                ) : (
                                    <input id={`editar-${campo.nombre}`} type={campo.tipo || 'text'} min={campo.min} step={campo.entero ? '1' : undefined} value={valores[campo.nombre] ?? ''} onChange={(e) => cambiar(campo.nombre, e.target.value)} required={campo.requerido} />
                                )}
                            </div>
                        ))}
                    </div>
                    {error && <div className="estado-mensaje error modal-error" role="alert">{error}</div>}
                    <footer className="modal-edicion-acciones">
                        <button type="button" className="btn-modal-cancelar" onClick={onCerrar} disabled={guardando}>Cancelar</button>
                        <button type="submit" className="btn-modal-guardar" style={{ backgroundColor: color }} disabled={guardando}>
                            {guardando ? 'Guardando…' : 'Guardar cambios'}
                        </button>
                    </footer>
                </form>
            </section>
        </div>
    );
}
