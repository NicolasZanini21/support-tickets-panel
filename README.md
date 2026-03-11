// Take-home Challenge Angular – Panel de Soporte y Gestión de Tickets
// Seniority: Semi-senior

## Funcionalidades implementadas

// Lista de tickets (/tickets)
- Tabla con columnas: ID, Título, Estado, Prioridad, Categoría, Responsable, Creación, Última actualización
- Búsqueda por texto (título o descripción) con debounceTime y cancelación de requests usando switchMap
- Filtros por estado, prioridad, categoría y responsable
- Orden por última actualización (default) o prioridad
- Paginación client-side (justificación: mock local, no hay backend real)
- Estados de UI: loading, empty state y error con botón de reintento

// Detalle de ticket (/tickets/:id)
- Header con los datos principales del ticket
- Lista de comentarios con autor, fecha y mensaje
- Acciones: cambiar estado y prioridad, con guardado en el mock
- Agregar comentarios con validación mínima
- Botón "Volver" que preserva filtros y página

// Crear / Editar ticket (/tickets/new y /tickets/:id/edit)
- Formulario con validaciones claras:
  - Título: mínimo 5 caracteres
  - Descripción: mínimo 20 caracteres
  - Categoría, Prioridad, Responsable
  - Estado solo editable en edición
- Feedback visual al guardar

## Mock API / Datos
- 60 tickets generados con diferentes estados, prioridades, categorías y responsables
- Comentarios simulados por ticket con mock local
- Todos los cambios se guardan en localStorage para persistencia temporal durante la sesión

## Arquitectura y decisiones técnicas
- Angular 17 + Standalone Components para simplificar lazy loading y modularidad
- Servicios con BehaviorSubject y signals para manejo de estado reactivo
- Uso de RxJS operators: debounceTime, distinctUntilChanged, switchMap, catchError, finalize
- Deep-linking: filtros, búsqueda, orden y página se sincronizan con query params
- Interfaz de usuario responsive y accesible (labels, navegación por teclado, feedback claro)
- TrackBy usado en ngFor para optimización de rendering
- Persistencia local: tickets y comentarios guardados en localStorage

## Cómo correr la app
1. Clonar el repositorio
// git clone <URL_DEL_REPO>
// cd support-tickets-panel
2. Instalar dependencias
// npm install
3. Levantar la app
// npm start
4. Abrir en el navegador
// http://localhost:4200

## Rutas principales
- /tickets → Lista de tickets (filtros, búsqueda, paginación)
- /tickets/new → Crear un ticket
- /tickets/:id → Ver detalle de un ticket y sus comentarios
- /tickets/:id/edit → Editar un ticket existente

## Estructura del proyecto
- /shared → Modelos y componentes compartidos
- /features/tickets → Páginas, forms, detalle y mocks
- /core → Servicios, guards e interceptors (si los hubiera)
