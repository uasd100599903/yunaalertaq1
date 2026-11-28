# 🌊 YunaAlerta API

API REST desarrollada con Node.js y Express para el proyecto integrador **YunaAlerta**, una plataforma orientada al monitoreo de incidencias, gestión de refugios temporales y difusión de reportes oficiales relacionados con emergencias e inundaciones en la región del Cibao Nordeste.

---

## 📋 Descripción del Proyecto

YunaAlerta surge como una solución para centralizar la información relacionada con situaciones de emergencia provocadas por inundaciones, desbordamientos de ríos, carreteras bloqueadas y necesidades de refugio en comunidades cercanas a la cuenca del río Yuna.

La API permite:

- Registrar incidencias reportadas por ciudadanos.
- Consultar y administrar refugios disponibles.
- Gestionar reportes informativos emitidos por autoridades y medios oficiales.
- Intercambiar información mediante servicios REST utilizando JSON.

---

## 🎯 Objetivos

- Facilitar el acceso a información crítica durante emergencias.
- Centralizar el manejo de incidencias y refugios.
- Proporcionar una base para futuras aplicaciones web y móviles.
- Servir como backend para el sistema YunaAlerta.

---

# 🛠 Tecnologías Utilizadas

- Node.js
- Express.js
- CORS
- JSON

---

# 📂 Estructura del Proyecto

```text
YunaAlertaAPI/
│
├── server.js
├── package.json
├── package-lock.json
└── README.md

---

# 📂 Estructura del Proyecto
    1.Clonar el repositorio: 
        git clone <URL_DEL_REPOSITORIO>
    2. Entrar al proyecto
        cd YunaAlertaAPI
    3. Instalar dependencias
        npm install
    4. Ejecutar el servidor
        node server.js

Servidor disponible en: http://localhost:3000

# La API trabaja con tres recursos principales.

## 1. Incidencias: Representan situaciones de emergencia reportadas por ciudadanos.

Ejemplo:
    JSON
    {
    "id": 1,
    "comunidad": "San Francisco de Macorís",
    "descripcion": "Crecida del río Yuna",
    "severidad": "Alta",
    "estado": "Activa"
    }

##  2. Refugios: Representan centros habilitados para albergar personas afectadas.

Ejemplo:

    JSON
    {
    "id": 1,
    "nombre": "Escuela Juan Pablo Duarte",
    "comunidad": "San Francisco",
    "capacidad": 150,
    "ocupacionActual": 45,
    "estado": "Disponible"
    }

## 3. Reportes: Representan noticias, boletines y comunicados oficiales.

Ejemplo:
    JSON
    {
    "id": 1,
    "fuente": "Defensa Civil",
    "titulo": "Aumento de alerta",
    "resumen": "Incremento del nivel de los ríos.",
    "fecha": "2026-06-12",
    "urgencia": "Alta"
}
--------------------------------------------------------

# Endpoints Disponibles

📍 Incidencias
Método	Endpoint	Descripción
GET	/api/incidencias	Obtener todas las incidencias
GET	/api/incidencias/:id	Obtener una incidencia
POST	/api/incidencias	Registrar una incidencia
PATCH	/api/incidencias/:id	Actualizar una incidencia
DELETE	/api/incidencias/:id	Eliminar una incidencia

--------------------------------------------------------

🏠 Refugios
Método	Endpoint	Descripción
GET	/api/refugios	Obtener todos los refugios
GET	/api/refugios/:id	Obtener un refugio
POST	/api/refugios	Registrar un refugio
PATCH	/api/refugios/:id	Actualizar un refugio

--------------------------------------------------------

📰 Reportes
Método	Endpoint	Descripción
GET	/api/reportes	Obtener todos los reportes
GET	/api/reportes/:id	Obtener un reporte
POST	/api/reportes	Registrar un reporte
DELETE	/api/reportes/:id	Eliminar un reporte

Autor
Cristopher Santiago Helena Pérez
Matrícula: 100658882

Escuela de Informática
    Facultad de Ciencias
    Universidad Autónoma de Santo Domingo (UASD)
## Actualización de registros (PATCH)

Los tres recursos admiten actualización parcial mediante `Content-Type: application/json`. Los registros iniciales también pueden editarse porque la actualización se realiza por su ID.

- `PATCH /api/incidencias/:id`: `comunidad`, `descripcion`, `severidad` (`Baja`, `Media`, `Alta`) y `estado` (`Activa`, `Atendiendo`, `Resuelto`).
- `PATCH /api/refugios/:id`: `nombre`, `comunidad`, `provincia`, `capacidad`, `ocupacionActual` y `estado` (`Disponible`, `Cerrado`). La capacidad debe ser un entero positivo y la ocupación debe estar entre cero y la capacidad.
- `PATCH /api/reportes/:id`: `fuente`, `titulo`, `resumen`, `urgencia` (`Baja`, `Media`, `Alta`, `Crítica`) y `fecha`.

La API devuelve `404` si el ID no existe y `400` si el cuerpo está vacío, contiene campos no permitidos o incumple las validaciones.
