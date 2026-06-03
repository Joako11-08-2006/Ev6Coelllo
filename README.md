# TechSolutions — Gestión de Cursos Tecnológicos

Proyecto desarrollado para la **Evaluación N°03** del curso **Desarrollo de Aplicaciones Web Avanzado**.

**Alumno:** Coello Palomino, Ricardo  
**Semana:** 12 | **Sección:** A-B

---

## Requisitos

- Node.js 18+
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

---

## Actividades implementadas

### Actividad 1 — Componentes Reutilizables (`/components`)

| Componente | Archivo | Descripción |
|---|---|---|
| `CourseCard` | `components/CourseCard.tsx` | Muestra imagen, nombre, descripción, categoría y botón "Ver Detalles" |
| `StatusBadge` | `components/StatusBadge.tsx` | Indica estado: Activo / En Progreso / Finalizado |
| `ActionButton` | `components/ActionButton.tsx` | Variante primary/secondary, estado disabled y loading |

### Actividad 2 — Interfaz Responsive

- Ruta: **`/courses`**
- Grid responsive: 1 col (móvil) → 2 (sm) → 3 (lg) → 4 (xl)
- Muestra 8 cursos con filtro por categoría y buscador
- 100% Tailwind CSS

### Actividad 3 — Dashboard con shadcn/ui

- Ruta: **`/dashboard`**
- Componentes shadcn/ui usados: `Card`, `Button`, `Badge`, `Tabs`
- Muestra: total de cursos, activos, en progreso, finalizados
- Tabla filtrable por estado con pestañas

### Actividad 4 — API Routes

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/courses` | Lista todos los cursos |
| POST | `/api/courses` | Registra un nuevo curso |

**Body para POST:**
```json
{
  "nombre": "React Avanzado",
  "categoria": "Frontend",
  "duracion": 40
}
```

---

## Evidencias (capturas esperadas)

| # | URL | Descripción |
|---|---|---|
| 1 | `http://localhost:3000/courses` | Catálogo de cursos responsive |
| 2 | `http://localhost:3000/dashboard` | Dashboard con shadcn/ui |
| 3 | GET `/api/courses` | Lista de cursos en JSON |
| 4 | POST `/api/courses` | Creación de nuevo curso |

---

## Estructura del proyecto

```
techsolutions/
├── app/
│   ├── api/courses/route.ts    # API Routes (GET + POST)
│   ├── courses/page.tsx        # Actividad 2 — Interfaz responsive
│   ├── dashboard/page.tsx      # Actividad 3 — Dashboard shadcn/ui
│   ├── layout.tsx
│   └── page.tsx                # Home con navegación
├── components/
│   ├── ui/                     # Componentes shadcn/ui
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── tabs.tsx
│   ├── ActionButton.tsx        # Actividad 1
│   ├── CourseCard.tsx          # Actividad 1
│   └── StatusBadge.tsx         # Actividad 1
└── lib/
    ├── data.ts                 # Datos de cursos
    └── utils.ts                # cn() helper
```
