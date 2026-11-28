# 🌊 YunaAlerta — Sistema Integral de Gestión de Emergencias (Cibao Nordeste)

Autor: Cristopher Helena

Asignatura: Lenguaje de Programación III (UASD)

📖 Sobre el Proyecto

YunaAlerta es una plataforma web Full-Stack diseñada para centralizar, monitorear y gestionar información en tiempo real ante situaciones de inundación y emergencias climáticas en la cuenca del río Yuna (Región Cibao Nordeste, República Dominicana).

El sistema permite la articulación entre ciudadanos, organismos de socorro (Defensa Civil, COE) y autoridades locales mediante cinco módulos principales:

🚨 Reportes de Incidencias: Registro ciudadano y seguimiento de inundaciones, vías bloqueadas y niveles de severidad.

⛺ Centros de Refugio: Consulta de albergues oficiales habilitados en la región, disponibilidad, capacidad y registro de nuevos centros.

📰 Reportes Oficiales y Actualidades: Difusión de boletines oficiales, alertas meteorológicas y notas de prensa sobre operativos de rescate.

🌦️ Clima en Tiempo Real: Temperatura, lluvia, viento y riesgo estimado de inundación por provincia (Duarte, Hermanas Mirabal, María Trinidad Sánchez, Samaná y Sánchez Ramírez) con datos de la API de OpenWeatherMap.

📡 Simulación de Alerta: Ejercicio que simula la crecida del río Yuna con cuatro niveles (Normal, Vigilancia, Alerta y Alarma roja), recomendaciones de qué hacer, comunidades en riesgo y refugios con cupos disponibles. Un banner fijo avisa en todas las vistas mientras el simulacro está activo.

# 🆕 Novedades de esta versión

- **API de clima (OpenWeatherMap):** se consulta `https://api.openweathermap.org/data/2.5/weather?lat=${prov.lat}&lon=${prov.lon}&appid=${API_KEY}&units=metric&lang=es` para cada provincia (coordenadas en `src/data/provincias.js`). Incluye caché de 2 minutos, botón "Actualizar" y actualización automática cada 10 minutos.
- **Simulación de alerta:** ver `src/hooks/useSimulacro.js` (lógica), `src/data/niveles.js` (niveles) y `src/components/SimulacroSection.jsx` (pantalla). El simulacro puede registrar una incidencia marcada como `[SIMULACRO]` usando la API del backend.
- **12 refugios nuevos** (17 en total) con el campo `provincia`; filtros por provincia, búsqueda y "solo con cupos" en la sección de refugios, y barra de ocupación por refugio.
- **Mejoras de apariencia:** encabezado renovado, resumen de datos en la portada, tarjetas de clima y refugios, animaciones suaves, diseño adaptado al celular (menú deslizable) y estilos de foco para accesibilidad.
- **Backend:** `GET /api/refugios` acepta `?provincia=Duarte` y `?disponibles=true`; se validan la capacidad y la ocupación de los refugios.
- **Configuración centralizada:** la URL de la API ya no está repetida en cada componente (`src/config.js`).

# 🔑 Configuración de la API del clima

1. Crea una cuenta gratuita en https://openweathermap.org y copia tu API key (menú "API keys"). Las claves nuevas pueden tardar unos minutos en activarse.
2. En la carpeta raíz del proyecto, copia el archivo `.env.example` y renómbralo como `.env`.
3. Pega tu clave en el archivo `.env`:

VITE_OPENWEATHER_API_KEY=tu_api_key_aqui

4. Reinicia el frontend (`npm run dev`) para que lea la variable.

El archivo `.env` está en el `.gitignore`, así que **no se sube a GitHub**. Sin clave (o si la API falla) el módulo de clima muestra datos de demostración y un aviso. Nota: como Vite incluye las variables `VITE_*` en el código del navegador, la clave no es secreta del todo; para un sistema real habría que consultar la API desde el backend.

# 📂 Estructura del Proyecto Unificado

El proyecto integra tanto el cliente (React + Vite) como el servidor (Node.js + Express) en una misma carpeta raíz:

YunaAlerta-FullStack/
├── backend/              # API REST en Node.js y Express (server.js)
├── public/               # Recursos estáticos e imágenes del proyecto
├── src/                  # Componentes modulares de React y hojas de estilo
├── index.html            # Punto de entrada de la interfaz web
├── package.json          # Dependencias del Frontend (React/Vite)
├── vite.config.js        # Configuración del empaquetador Vite
└── README.md             # Documentación e instrucciones de ejecución


⚙️ Requisitos Previos

Para ejecutar el proyecto en un entorno local, asegúrate de tener instalado:

Node.js (v16 o superior).

Un navegador web moderno (Chrome, Edge, Firefox).

# 🚀 Instrucciones de Instalación y Ejecución

Para que el sistema funcione correctamente, debes iniciar ambos servidores en dos terminales separadas desde la carpeta raíz del proyecto.

## 1️⃣ Iniciar el Backend (API REST - Puerto 3000)

Abre una terminal en la carpeta raíz del proyecto y entra a la carpeta del servidor:

cd backend


Instala las dependencias de la API:

npm install


Inicia el servidor:

node server.js


Verifica en la consola que el servidor esté activo en: http://localhost:3000

## 2️⃣ Iniciar el Frontend (Interfaz React - Puerto 5173/5174)

Abre una segunda ventana de terminal ubicada directamente en la carpeta raíz del proyecto (donde están src/, public/ y index.html).

Instala las dependencias de React y Vite:

npm install


Levanta el entorno de desarrollo:

npm run dev


Abre en tu navegador el enlace local indicado por Vite (por ejemplo: http://localhost:5173 o http://localhost:5174).

# 🧪 Guía de Pruebas y Testeo

## A. Pruebas desde la Interfaz Web (End-to-End)

Navegación Modular: En la pantalla de inicio, haz clic sobre cualquiera de las tarjetas principales (Incidencias y Emergencias, Centros de Refugio o Reportes Oficiales) o utiliza la barra de navegación superior para cambiar de vista sin recargar la página.

Lectura Dinámica (GET): Verifica que se carguen automáticamente los datos precargados desde la API (refugios del Bajo Yuna, incidencias activas y boletines oficiales).

Creación de Registros (POST):

Completa el formulario de Nueva Incidencia, Nuevo Refugio o Nuevo Reportaje y presiona enviar.

Comprueba que la nueva tarjeta aparece instantáneamente en la lista superior sin refrescar el navegador.

Eliminación (DELETE): Haz clic en el botón "🗑️ Eliminar Reporte" en una incidencia o boletín para verificar que se remueve tanto de la vista como del estado del servidor.

Manejo de Errores: Si detienes el servidor de Node.js (Ctrl + C) y recargas React, la interfaz mostrará una alerta controlada indicando la pérdida de conexión con la API.

## B. Pruebas Directas a la API (http://localhost:3000)

Puedes probar los endpoints directamente desde el navegador o Thunder Client:

GET http://localhost:3000/api/incidencias — Devuelve el listado JSON de incidencias.

GET http://localhost:3000/api/refugios — Devuelve los albergues registrados.

GET http://localhost:3000/api/reportes — Devuelve los boletines y noticias oficiales.

POST http://localhost:3000/api/incidencias — Envía un JSON con { "comunidad": "Villa Riva", "descripcion": "Prueba", "severidad": "Alta" } para crear un registro (devuelve 400 Bad Request si faltan campos).
## ✏️ Edición de registros (nueva funcionalidad)

Las secciones de Incidencias, Refugios y Reportes Oficiales ahora permiten editar tanto los registros precargados como los creados desde la interfaz. Cada tarjeta dispone de un botón **Editar** que abre una ventana modal con los datos actuales. Al guardar, el frontend envía una solicitud `PATCH` y actualiza la tarjeta sin recargar la página.

- **Incidencias:** comunidad, descripción, severidad y estado.
- **Refugios:** nombre, comunidad, provincia, capacidad, ocupación actual y estado administrativo. La API impide que la ocupación supere la capacidad.
- **Reportes:** fuente, título, resumen, urgencia y fecha.

La API valida los campos permitidos y responde con `400` cuando los datos no cumplen las reglas, o `404` cuando el registro no existe. Los endpoints de actualización son `PATCH /api/incidencias/:id`, `PATCH /api/refugios/:id` y `PATCH /api/reportes/:id`.
