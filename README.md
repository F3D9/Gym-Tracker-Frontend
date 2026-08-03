# GymTracker — Frontend

Frontend de **GymTracker**, una app full-stack para registrar rutinas y entrenamientos de gimnasio. Este repo contiene la SPA en React + TypeScript + Vite que consume la API del backend en NestJS.

🔗 Pagina: [Gym-Tracker-Frontend](https://f3d9.github.io/Gym-Tracker-Frontend/)

🔗 Repositorio Backend: [Gym-Tracker-Backend](https://github.com/F3D9/Gym-Tracker-Backend)

## Stack

- **React 19** + **TypeScript**
- **Vite** como bundler y dev server
- **React Router** para el ruteo client-side
- CSS plano por componente (sin frameworks de UI)
- Autenticación vía JWT en cookie httpOnly, manejada por el backend

## Funcionalidades

- **Gestión de rutinas**: creación y edición de rutinas con ejercicios, series y su orden.
- **Registro de entrenamientos**: modal de sesión con cronómetro, volumen total acumulado y progreso de series completadas.
- **Progresión automática**: cada serie se precarga con el peso y las repeticiones de la última vez que se entrenó esa rutina (matching exacto por ejercicio + orden de serie), para que si no hubo progreso alcance con marcar el check.
- **Tipos de serie**: soporte para series normales, de calentamiento (warmup) y dropset.
- Menú de opciones por ejercicio (reemplazar / eliminar) dentro de una sesión activa.

## Arquitectura
 
GymTracker está diseñado como **dos servicios desacoplados**, no como un monolito: este repo contiene únicamente el frontend (SPA), y toda la lógica de negocio, persistencia y autenticación vive en el [backend](https://github.com/F3D9/Gym-Tracker-Backend), en un repositorio separado.
 
![Arquitectura](./src/assets/Arquitectura.png)

Esta separación fue una decisión deliberada, no una consecuencia de cómo se fue armando el código:
 
- **Contrato de API explícito**: el frontend no conoce la base de datos ni cómo se calculan los datos — solo consume endpoints REST con contratos de request/response definidos. Cualquiera de los dos lados puede cambiar su implementación interna sin romper al otro, siempre que el contrato se mantenga.
- **CI/CD independiente por repo**: cada proyecto tiene su propio pipeline de GitHub Actions y su propio destino de deploy (GitHub Pages para el estático, Render para el servicio con runtime). Un cambio de UI no dispara un redeploy del backend, y viceversa.
- **Autenticación cross-origin**: como frontend y backend viven en dominios distintos, la sesión se maneja con JWT en una cookie httpOnly configurada con `SameSite=None` y `Secure`, y CORS habilitado con `credentials: true` en el backend apuntando al origin exacto del frontend.
- **Frontera de configuración clara**: el frontend recibe la URL del backend vía `VITE_API_URL` en build time (inyectada como secret en el workflow), mientras que el backend maneja su propia configuración de runtime (`DATABASE_URL`, `JWT_SECRET`) como variables de entorno del servicio.
Esta arquitectura refleja cómo suelen organizarse los equipos en proyectos reales: frontend y backend se desarrollan, testean y deployan en paralelo, sin bloquearse entre sí.

## Requisitos previos

- Node.js 20+
- El [backend de GymTracker](https://github.com/F3D9/Gym-Tracker-Backend) corriendo (local o deployado), con su URL disponible.

## Instalación

```bash
git clone https://github.com/F3D9/Gym-Tracker-Frontend.git
cd Gym-Tracker-Frontend
npm install
```

## Variables de entorno

Creá un archivo `.env.development` (o `.env.local`) en la raíz con la URL del backend:

```
VITE_API_URL=http://localhost:3000
```

En producción, esta variable se define como secret en el workflow de GitHub Actions y apunta a la URL del backend deployado.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo de Vite con HMR |
| `npm run build` | Type-checks (`tsc -b`) y genera el build de producción en `dist/` |
| `npm run lint` | Corre ESLint sobre el proyecto |
| `npm run preview` | Sirve localmente el build de producción para probarlo |

## Deploy

El sitio se deploya automáticamente a **GitHub Pages** vía GitHub Actions en cada push a `main`. El workflow:

1. Instala dependencias y corre `npm run build`, inyectando `VITE_API_URL` desde los secrets del repo.
2. Publica el contenido de `dist/` en GitHub Pages.

Al ser una SPA, el ruteo del lado del cliente requiere un `404.html` de fallback (incluido en `public/`) para que las rutas internas no rompan al refrescar la página.

## Estructura del proyecto

```
src/
├── components/       # Componentes reutilizables (modales, formularios, selectores)
├── pages/             # Vistas de nivel superior (Dashboard, etc.)
├── services/          # Llamadas a la API del backend
├── types/             # Tipos e interfaces compartidos (Routine, Exercise, Workout, etc.)
```