# FleetControl Frontend

Sistema de gestión de flotas vehiculares. Frontend React desacoplado que consume el backend Laravel via API REST.

## Stack

| Herramienta | Versión |
|-------------|---------|
| React | 18+ |
| Vite | 6+ |
| React Router | v6 |
| TanStack Query | v5 |
| Axios | latest |
| Tailwind CSS | v3 |
| Iconos | Material Symbols Outlined (CDN) |
| Fuentes | DM Sans + JetBrains Mono (Google Fonts) |

## Setup Local

```bash
# 1. Clonar e instalar
git clone <repo-url>
cd fleetcontrol-frontend
npm install

# 2. Configurar variables de entorno
cp .env .env.local
# Editar VITE_API_URL si es necesario (default: http://localhost:8000)

# 3. Iniciar dev server
npm run dev
```

El frontend se ejecuta en `http://localhost:5173` por defecto.

## Configuración requerida en el Backend

El backend Laravel debe tener la siguiente configuración para que funcione el CORS y la autenticación:

```env
# .env del backend
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Asegúrate de que `config/cors.php` permite los orígenes del frontend.

## Estructura de Carpetas

```
src/
├── api/          ← Funciones axios por módulo (vehicles.js, fleets.js, etc.)
├── hooks/        ← Custom hooks con TanStack Query (useVehicles.js, etc.)
├── components/
│   ├── layout/   ← Sidebar, TopBar, PageShell
│   └── ui/       ← Átomos reutilizables (KpiCard, StatusBadge, FuelBar, etc.)
├── pages/        ← Una página por módulo del backend
├── lib/          ← Instancia axios configurada
├── App.jsx       ← Router principal
└── main.jsx      ← Entry point con QueryClientProvider
```

## Cómo Añadir una Nueva Pantalla

1. **API** — Crear `src/api/nuevoModulo.js` con las funciones CRUD
2. **Hook** — Crear `src/hooks/useNuevoModulo.js` con query + mutations
3. **Página** — Crear `src/pages/NuevoModulo.jsx` con tabla, loading, error states
4. **Ruta** — Añadir la ruta en `src/App.jsx` dentro del `ProtectedRoute`
5. **Nav** — Añadir el item en `src/components/layout/Sidebar.jsx`

## Autenticación

El backend usa Sanctum con tokens Bearer. El flujo es:

1. `POST /api/v1/login` → devuelve `{ access_token, token_type: "Bearer", user }`
2. El token se guarda en `localStorage` como `fc_token`
3. Todas las requests incluyen `Authorization: Bearer <token>` automáticamente
4. Un interceptor de Axios redirige a `/login` si recibe un 401

## Design System

Los tokens de diseño (colores, bordes, sombras, fuentes) están definidos en `tailwind.config.js` siguiendo el sistema Zentra. No usar los colores default de Tailwind para UI.
