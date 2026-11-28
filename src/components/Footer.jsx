export default function Footer() {
    return (
        <footer id="contacto">
        <p><strong>Proyecto académico - YunaAlerta</strong></p>
        <p>Región Cibao Nordeste | Cuenca del Río Yuna</p>
        <img 
            src="/imagenes/Icono.png" 
            alt="Icono YunaAlerta" 
            onError={(e) => e.target.style.display = 'none'} 
        />
        </footer>
    );
}