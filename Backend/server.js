const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json()); // Permite recibir datos en formato JSON
app.use(cors());

const PORT = process.env.PORT || 3000;

// ==========================================
// BASE DE DATOS EN MEMORIA (RECURSOS)
// ==========================================
// --- DATOS INICIALES ENRIQUECIDOS PARA YUNAALERTA ---

let refugios = [
    {
        id: 1,
        nombre: "Escuela Primaria Juan Pablo Duarte",
        comunidad: "Villa Riva",
        provincia: "Duarte",
        capacidad: 250,
        ocupacionActual: 45,
        estado: "Disponible"
    },
    {
        id: 2,
        nombre: "Polideportivo Bajo Techo San Francisco",
        comunidad: "San Francisco de Macorís",
        provincia: "Duarte",
        capacidad: 600,
        ocupacionActual: 120,
        estado: "Disponible"
    },
    {
        id: 3,
        nombre: "Centro Comunal de Arenoso",
        comunidad: "Arenoso",
        provincia: "Duarte",
        capacidad: 180,
        ocupacionActual: 30,
        estado: "Disponible"
    },
    {
        id: 4,
        nombre: "Escuela Básica Los Bejucos",
        comunidad: "Pimentel",
        provincia: "Duarte",
        capacidad: 150,
        ocupacionActual: 12,
        estado: "Disponible"
    },
    {
        id: 5,
        nombre: "Liceo Secundario Profesor Juan Bosch",
        comunidad: "Cotuí",
        provincia: "Sánchez Ramírez",
        capacidad: 350,
        ocupacionActual: 85,
        estado: "Disponible"
    },
    {
        id: 6,
        nombre: "Escuela Básica Cenoví",
        comunidad: "Cenoví",
        provincia: "Duarte",
        capacidad: 200,
        ocupacionActual: 40,
        estado: "Disponible"
    },
    {
        id: 7,
        nombre: "Club Deportivo Las Guáranas",
        comunidad: "Las Guáranas",
        provincia: "Duarte",
        capacidad: 220,
        ocupacionActual: 60,
        estado: "Disponible"
    },
    {
        id: 8,
        nombre: "Salón Multiusos Los Rieles",
        comunidad: "Bajo Yuna (Los Rieles)",
        provincia: "Duarte",
        capacidad: 160,
        ocupacionActual: 150,
        estado: "Disponible"
    },
    {
        id: 9,
        nombre: "Liceo Secundario de Castillo",
        comunidad: "Castillo",
        provincia: "Duarte",
        capacidad: 300,
        ocupacionActual: 25,
        estado: "Disponible"
    },
    {
        id: 10,
        nombre: "Polideportivo de Salcedo",
        comunidad: "Salcedo",
        provincia: "Hermanas Mirabal",
        capacidad: 500,
        ocupacionActual: 90,
        estado: "Disponible"
    },
    {
        id: 11,
        nombre: "Escuela Básica de Tenares",
        comunidad: "Tenares",
        provincia: "Hermanas Mirabal",
        capacidad: 240,
        ocupacionActual: 35,
        estado: "Disponible"
    },
    {
        id: 12,
        nombre: "Centro Comunal de Villa Tapia",
        comunidad: "Villa Tapia",
        provincia: "Hermanas Mirabal",
        capacidad: 170,
        ocupacionActual: 20,
        estado: "Disponible"
    },
    {
        id: 13,
        nombre: "Gimnasio Municipal de Nagua",
        comunidad: "Nagua",
        provincia: "María Trinidad Sánchez",
        capacidad: 450,
        ocupacionActual: 110,
        estado: "Disponible"
    },
    {
        id: 14,
        nombre: "Escuela Básica de Cabrera",
        comunidad: "Cabrera",
        provincia: "María Trinidad Sánchez",
        capacidad: 210,
        ocupacionActual: 15,
        estado: "Disponible"
    },
    {
        id: 15,
        nombre: "Club Deportivo de Sánchez",
        comunidad: "Sánchez",
        provincia: "Samaná",
        capacidad: 190,
        ocupacionActual: 0,
        estado: "Disponible"
    },
    {
        id: 16,
        nombre: "Escuela Básica de Las Terrenas",
        comunidad: "Las Terrenas",
        provincia: "Samaná",
        capacidad: 230,
        ocupacionActual: 50,
        estado: "Disponible"
    },
    {
        id: 17,
        nombre: "Escuela Básica de Cevicos",
        comunidad: "Cevicos",
        provincia: "Sánchez Ramírez",
        capacidad: 260,
        ocupacionActual: 70,
        estado: "Disponible"
    }
];

let incidencias = [
    {
        id: 1,
        comunidad: "Villa Riva",
        descripcion: "Crecida repentina del río Yuna sobrepasa el dique protector en el sector La Bajada.",
        severidad: "Alta",
        estado: "Activa"
    },
    {
        id: 2,
        comunidad: "Bajo Yuna (Los Rieles)",
        descripcion: "Carretera principal anegada con más de dos pies de agua, impidiendo el tránsito de vehículos livianos.",
        severidad: "Media",
        estado: "Activa"
    },
    {
        id: 3,
        comunidad: "Arenoso",
        descripcion: "Aniego parcial de viviendas rurales debido al desbordamiento de cañadas tributarias al Yuna.",
        severidad: "Alta",
        estado: "Atendiendo"
    },
    {
        id: 4,
        comunidad: "San Francisco de Macorís",
        descripcion: "Pequeño deslizamiento de tierra temporal en la vía secundaria hacia el Jaya sin obstrucción total.",
        severidad: "Baja",
        estado: "Resuelto"
    }
];

let reportes = [
    {
        id: 1,
        fuente: "COE",
        titulo: "COE declara Alerta Roja para la provincia Duarte por crecida del río Yuna",
        resumen: "El Centro de Operaciones de Emergencia eleva los niveles de alerta debido a las lluvias continuas en la cordillera Oriental que alimentan la cuenca.",
        urgencia: "Crítica",
        fecha: "Hoy, 08:00 AM"
    },
    {
        id: 2,
        fuente: "Defensa Civil",
        titulo: "Operativo de evacuación preventiva en zonas vulnerables del Bajo Yuna",
        resumen: "Brigadas de rescate y voluntarios realizan evacuaciones obligatorias y preventivas en comunidades incomunicadas de Villa Riva.",
        urgencia: "Alta",
        fecha: "Hoy, 10:30 AM"
    },
    {
        id: 3,
        fuente: "Ayuntamiento SFM",
        titulo: "Habilitan comedores económicos móviles en refugios oficiales",
        resumen: "En coordinación con el Plan Social de la Presidencia, se comenzaron a distribuir raciones alimenticias cocidas a las familias desplazadas.",
        urgencia: "Media",
        fecha: "Ayer"
    },
    {
        id: 4,
        fuente: "Listín Diario / Redacción Regional",
        titulo: "Más de 10 comunidades incomunicadas tras desbordamiento nocturno",
        resumen: "Informe especial sobre la situación crítica en los sectores agrícolas del Bajo Yuna, donde los productores reportan pérdidas preliminares.",
        urgencia: "Alta",
        fecha: "Hace 2 días"
    },
    {
        id: 5,
        fuente: "Cruz Roja Dominicana",
        titulo: "Brigada médica brinda asistencia primaria en albergues",
        resumen: "Equipos de salud y paramédicos atienden preventivamente a niños y envejecientes en el polideportivo y escuelas habilitadas como centros.",
        urgencia: "Media",
        fecha: "Hace 2 días"
    },
    {
        id: 6,
        fuente: "ONAMET / INDOMET",
        titulo: "Pronóstico meteorológico: Persisten las lluvias en el Cibao Nordeste",
        resumen: "Informe técnico sobre las condiciones climáticas previstas para las próximas 48 horas en toda la región nororiental del país.",
        urgencia: "Baja",
        fecha: "Hace 3 días"
    }
];

// ==========================================
// ENDPOINTS DE INCIDENCIAS (5 endpoints)
// ==========================================

// 1. GET: Obtener todas las incidencias
app.get('/api/incidencias', (req, res) => {
    res.status(200).json({
        success: true,
        count: incidencias.length,
        data: incidencias
    });
});

// 2. GET: Obtener una incidencia por ID
app.get('/api/incidencias/:id', (req, res) => {
    const incidencia = incidencias.find(i => i.id === parseInt(req.params.id));
    if (!incidencia) {
        return res.status(404).json({ success: false, message: "Incidencia no encontrada" });
    }
    res.status(200).json({ success: true, data: incidencia });
});

// 3. POST: Crear una nueva incidencia (con validación básica)
app.post('/api/incidencias', (req, res) => {
    const { comunidad, descripcion, severidad } = req.body;
    
    if (!comunidad || !descripcion || !severidad) {
        return res.status(400).json({ 
            success: false, 
            message: "Datos inválidos. Faltan campos obligatorios: comunidad, descripcion, severidad." 
        });
    }

    const nuevaIncidencia = {
        id: incidencias.length > 0 ? incidencias[incidencias.length - 1].id + 1 : 1,
        comunidad,
        descripcion,
        severidad,
        estado: "Activa"
    };

    incidencias.push(nuevaIncidencia);
    res.status(201).json({ success: true, message: "Incidencia registrada con éxito", data: nuevaIncidencia });
});

// 4. PATCH: Actualizar uno o varios campos de una incidencia
app.patch('/api/incidencias/:id', (req, res) => {
    const incidencia = incidencias.find(i => i.id === Number(req.params.id));
    if (!incidencia) return res.status(404).json({ success: false, message: "Incidencia no encontrada" });

    const campos = ['comunidad', 'descripcion', 'severidad', 'estado'];
    const enviados = Object.keys(req.body || {});
    if (enviados.length === 0 || enviados.some(campo => !campos.includes(campo))) {
        return res.status(400).json({ success: false, message: "Envía al menos un campo válido para actualizar." });
    }
    for (const campo of ['comunidad', 'descripcion']) {
        if (req.body[campo] !== undefined && (typeof req.body[campo] !== 'string' || !req.body[campo].trim())) {
            return res.status(400).json({ success: false, message: `El campo ${campo} debe contener texto.` });
        }
    }
    if (req.body.severidad !== undefined && !['Baja', 'Media', 'Alta'].includes(req.body.severidad)) {
        return res.status(400).json({ success: false, message: "La severidad debe ser Baja, Media o Alta." });
    }
    if (req.body.estado !== undefined && !['Activa', 'Atendiendo', 'Resuelto'].includes(req.body.estado)) {
        return res.status(400).json({ success: false, message: "El estado debe ser Activa, Atendiendo o Resuelto." });
    }

    campos.forEach(campo => {
        if (req.body[campo] !== undefined) incidencia[campo] = typeof req.body[campo] === 'string' ? req.body[campo].trim() : req.body[campo];
    });
    res.status(200).json({ success: true, message: "Incidencia actualizada correctamente", data: incidencia });
});

// 5. DELETE: Eliminar una incidencia
app.delete('/api/incidencias/:id', (req, res) => {
    const index = incidencias.findIndex(i => i.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ success: false, message: "Incidencia no encontrada" });
    }

    const eliminada = incidencias.splice(index, 1);
    res.status(200).json({ success: true, message: "Incidencia eliminada", data: eliminada[0] });
});

// ==========================================
// ENDPOINTS DE REFUGIOS (4 endpoints - Total 9)
// ==========================================

// 6. GET: Obtener todos los refugios
// Filtros opcionales: ?provincia=Duarte  y  ?disponibles=true (solo con cupos libres)
app.get('/api/refugios', (req, res) => {
    const { provincia, disponibles } = req.query;
    let resultado = refugios;

    if (provincia) {
        resultado = resultado.filter(r => r.provincia && r.provincia.toLowerCase() === provincia.toLowerCase());
    }
    if (disponibles === 'true') {
        resultado = resultado.filter(r => r.estado !== 'Cerrado' && r.capacidad - r.ocupacionActual > 0);
    }

    res.status(200).json({ success: true, count: resultado.length, data: resultado });
});

// 7. GET: Obtener un refugio por ID
app.get('/api/refugios/:id', (req, res) => {
    const refugio = refugios.find(r => r.id === parseInt(req.params.id));
    if (!refugio) {
        return res.status(404).json({ success: false, message: "Refugio no encontrado" });
    }
    res.status(200).json({ success: true, data: refugio });
});

// 8. POST: Registrar un refugio
app.post('/api/refugios', (req, res) => {
    const { nombre, comunidad, provincia, capacidad } = req.body;
    if (!nombre || !comunidad || !capacidad) {
        return res.status(400).json({ success: false, message: "Faltan campos obligatorios para el refugio." });
    }
    if (!Number.isInteger(capacidad) || capacidad <= 0) {
        return res.status(400).json({ success: false, message: "La capacidad debe ser un número entero mayor que 0." });
    }

    const nuevoRefugio = {
        id: refugios.length > 0 ? refugios[refugios.length - 1].id + 1 : 1,
        nombre,
        comunidad,
        provincia: provincia || "",
        capacidad,
        ocupacionActual: 0,
        estado: "Disponible"
    };

    refugios.push(nuevoRefugio);
    res.status(201).json({ success: true, message: "Refugio registrado", data: nuevoRefugio });
});

// 9. PATCH: Actualizar datos generales, capacidad, ocupación o estado del refugio
app.patch('/api/refugios/:id', (req, res) => {
    const refugio = refugios.find(r => r.id === Number(req.params.id));
    if (!refugio) return res.status(404).json({ success: false, message: "Refugio no encontrado" });

    const permitidos = ['nombre', 'comunidad', 'provincia', 'capacidad', 'ocupacionActual', 'estado'];
    const enviados = Object.keys(req.body || {});
    if (enviados.length === 0 || enviados.some(campo => !permitidos.includes(campo))) {
        return res.status(400).json({ success: false, message: "Envía al menos un campo válido para actualizar." });
    }
    for (const campo of ['nombre', 'comunidad', 'provincia']) {
        if (req.body[campo] !== undefined && (typeof req.body[campo] !== 'string' || !req.body[campo].trim())) {
            return res.status(400).json({ success: false, message: `El campo ${campo} debe contener texto.` });
        }
    }

    const capacidad = req.body.capacidad !== undefined ? req.body.capacidad : refugio.capacidad;
    const ocupacion = req.body.ocupacionActual !== undefined ? req.body.ocupacionActual : refugio.ocupacionActual;
    if (!Number.isInteger(capacidad) || capacidad <= 0) {
        return res.status(400).json({ success: false, message: "La capacidad debe ser un entero mayor que cero." });
    }
    if (!Number.isInteger(ocupacion) || ocupacion < 0 || ocupacion > capacidad) {
        return res.status(400).json({ success: false, message: "La ocupación debe ser un número entre 0 y la capacidad del refugio." });
    }
    if (req.body.estado !== undefined && !['Disponible', 'Cerrado'].includes(req.body.estado)) {
        return res.status(400).json({ success: false, message: "El estado debe ser Disponible o Cerrado." });
    }

    ['nombre', 'comunidad', 'provincia'].forEach(campo => {
        if (req.body[campo] !== undefined) refugio[campo] = req.body[campo].trim();
    });
    refugio.capacidad = capacidad;
    refugio.ocupacionActual = ocupacion;
    if (req.body.estado !== undefined) refugio.estado = req.body.estado;

    res.status(200).json({ success: true, message: "Refugio actualizado correctamente", data: refugio });
});

// ==========================================
// ENDPOINTS DE REPORTES (4 endpoints)
// ==========================================

// GET: Obtener todos los reportes
app.get('/api/reportes', (req, res) => {
    res.status(200).json({ success: true, count: reportes.length, data: reportes });
});

// GET: Obtener un reporte específico por ID
app.get('/api/reportes/:id', (req, res) => {
    const reporte = reportes.find(r => r.id === parseInt(req.params.id));
    if (!reporte) {
        return res.status(404).json({ success: false, message: "Reporte no encontrado" });
    }
    res.status(200).json({ success: true, data: reporte });
});

// POST: Registrar un nuevo reporte periodístico u oficial
app.post('/api/reportes', (req, res) => {
    const { fuente, titulo, resumen, urgencia } = req.body;
    if (!fuente || !titulo || !resumen) {
        return res.status(400).json({ success: false, message: "Faltan campos obligatorios: fuente, titulo, resumen." });
    }

    const nuevoReporte = {
        id: reportes.length > 0 ? reportes[reportes.length - 1].id + 1 : 1,
        fuente,
        titulo,
        resumen,
        fecha: new Date().toISOString().split('T')[0], // Fecha actual automática
        urgencia: urgencia || "Media"
    };

    reportes.push(nuevoReporte);
    res.status(201).json({ success: true, message: "Reporte registrado con éxito", data: nuevoReporte });
});

// PATCH: Actualizar los datos de un reporte existente
app.patch('/api/reportes/:id', (req, res) => {
    const reporte = reportes.find(r => r.id === Number(req.params.id));
    if (!reporte) return res.status(404).json({ success: false, message: "Reporte no encontrado" });

    const permitidos = ['fuente', 'titulo', 'resumen', 'urgencia', 'fecha'];
    const enviados = Object.keys(req.body || {});
    if (enviados.length === 0 || enviados.some(campo => !permitidos.includes(campo))) {
        return res.status(400).json({ success: false, message: "Envía al menos un campo válido para actualizar." });
    }
    for (const campo of ['fuente', 'titulo', 'resumen', 'fecha']) {
        if (req.body[campo] !== undefined && (typeof req.body[campo] !== 'string' || !req.body[campo].trim())) {
            return res.status(400).json({ success: false, message: `El campo ${campo} debe contener texto.` });
        }
    }
    if (req.body.urgencia !== undefined && !['Baja', 'Media', 'Alta', 'Crítica'].includes(req.body.urgencia)) {
        return res.status(400).json({ success: false, message: "La urgencia debe ser Baja, Media, Alta o Crítica." });
    }

    permitidos.forEach(campo => {
        if (req.body[campo] !== undefined) reporte[campo] = typeof req.body[campo] === 'string' ? req.body[campo].trim() : req.body[campo];
    });
    res.status(200).json({ success: true, message: "Reporte actualizado correctamente", data: reporte });
});

// DELETE:
app.delete('/api/reportes/:id', (req, res) => {
    const index = reportes.findIndex(r => r.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ success: false, message: "Reporte no encontrado" });
    }

    const eliminado = reportes.splice(index, 1);
    res.status(200).json({ success: true, message: "Reporte eliminado", data: eliminado[0] });
});

// ==========================================
// SERVIR EL FRONTEND (carpeta dist generada por Vite)
// ==========================================
const path = require('path');
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));
app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor de YunaAlerta corriendo en http://localhost:${PORT}`);
});