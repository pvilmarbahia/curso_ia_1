# Tareas de implementacion - Gestor de Tareas ICE

## 1. Preparar base del proyecto y layout principal

### Objetivo

Crear la base React + TypeScript + Material UI y dejar visible la pantalla principal vacia.

### Alcance incluido

- Configurar proyecto con React, TypeScript, Vite y Material UI.
- Crear `AppShell` con `AppHeader`, `MainContent` y region de feedback.
- Crear `TaskDashboardPage` como unica pantalla principal.
- Aplicar tema base de Material UI.
- Mostrar estado inicial sin tareas con accion para crear tarea.

### Archivos o carpetas previsibles

- `src/App.tsx`
- `src/main.tsx`
- `src/app/`
- `src/theme/`
- `src/features/tasks/`
- `src/components/`

### Criterios de aceptacion

- La app arranca sin errores.
- Se muestra el titulo de la aplicacion.
- Se muestra una unica pantalla sin rutas adicionales.
- El estado vacio indica que no hay tareas.
- Existe una accion visible para crear una tarea.

### Dependencias

- Ninguna.

## 2. Definir modelo de tarea, calculo ICE y formulario base

### Objetivo

Permitir introducir los datos de una tarea y calcular su puntuacion ICE de forma manual.

### Alcance incluido

- Definir tipos `Task` y datos relacionados.
- Crear utilidad para calcular `iceScore`.
- Crear `TaskFormPanel` en modo creacion.
- Crear campos de titulo, descripcion, impact, confidence y ease.
- Validar titulo obligatorio y valores ICE entre 1 y 10.
- Recalcular `iceScore` al cambiar valores ICE.

### Archivos o carpetas previsibles

- `src/types/`
- `src/utils/`
- `src/features/tasks/TaskFormPanel.tsx`
- `src/features/tasks/TaskFieldsGroup.tsx`
- `src/features/tasks/IceFieldsGroup.tsx`
- `src/features/tasks/task.types.ts`

### Criterios de aceptacion

- El usuario puede abrir el formulario de nueva tarea.
- El usuario puede escribir titulo y descripcion.
- El usuario puede editar impact, confidence y ease manualmente.
- La puntuacion ICE se calcula con `Impact x Confidence x Ease`.
- El formulario muestra errores si faltan datos obligatorios o valores validos.

### Dependencias

- Tarea 1.

## 3. Crear listado de tareas y acciones basicas

### Objetivo

Guardar tareas en estado local y mostrarlas en una lista operable.

### Alcance incluido

- Crear estado local de tareas en la pantalla o hook de feature.
- Crear `TaskListSection`, `TaskList`, `TaskItemCard` y `TaskItemActions`.
- Permitir crear tareas desde el formulario manual.
- Permitir completar o reabrir una tarea.
- Permitir eliminar una tarea.
- Mostrar titulo, descripcion, estado, valores ICE y `iceScore`.
- Mantener visibles las tareas completadas.

### Archivos o carpetas previsibles

- `src/features/tasks/TaskDashboardPage.tsx`
- `src/features/tasks/TaskListSection.tsx`
- `src/features/tasks/TaskList.tsx`
- `src/features/tasks/TaskItemCard.tsx`
- `src/features/tasks/TaskItemActions.tsx`
- `src/features/tasks/useTasks.ts`

### Criterios de aceptacion

- Una tarea confirmada aparece en el listado.
- Cada tarea muestra sus valores ICE y puntuacion total.
- El usuario puede marcar una tarea como completada o pendiente.
- El usuario puede eliminar una tarea.
- El estado vacio desaparece cuando hay tareas.

### Dependencias

- Tarea 2.

## 4. Anadir ordenacion y modo edicion

### Objetivo

Permitir revisar la lista por prioridad y modificar tareas ya creadas.

### Alcance incluido

- Crear `TaskListToolbar` y `SortControl`.
- Ordenar por mayor ICE, menor ICE y pendientes primero.
- Activar modo edicion desde una tarea existente.
- Reutilizar `TaskFormPanel` para editar titulo, descripcion y valores ICE.
- Recalcular `iceScore` tras editar impact, confidence o ease.
- Mantener el listado actualizado al guardar cambios.

### Archivos o carpetas previsibles

- `src/features/tasks/TaskListToolbar.tsx`
- `src/features/tasks/SortControl.tsx`
- `src/features/tasks/TaskFormPanel.tsx`
- `src/features/tasks/useTasks.ts`
- `src/utils/ice.ts`

### Criterios de aceptacion

- El usuario puede cambiar el criterio de ordenacion.
- La lista refleja correctamente el orden seleccionado.
- El usuario puede editar una tarea existente.
- Los cambios editados se guardan en la lista.
- La puntuacion ICE editada se recalcula correctamente.

### Dependencias

- Tarea 3.

## 5. Completar flujo con sugerencia ICE por IA

### Objetivo

Cerrar el flujo principal: crear tarea, pedir sugerencia ICE por IA, revisar, editar opcionalmente y confirmar.

### Alcance incluido

- Crear servicio de IA para solicitar impact, confidence, ease y justificacion.
- Crear `AiSuggestionPanel` con estados de carga, error y revision.
- Rellenar el formulario con la sugerencia recibida.
- Ajustar valores de IA fuera del rango 1 a 10.
- Permitir edicion manual aunque falle la IA.
- Crear `TaskConfirmedSummary` tras confirmar la tarea.
- Mostrar la tarea confirmada en el listado actualizado.

### Archivos o carpetas previsibles

- `src/services/ai.service.ts`
- `src/features/tasks/AiSuggestionPanel.tsx`
- `src/features/tasks/AiSuggestionLoading.tsx`
- `src/features/tasks/AiSuggestionError.tsx`
- `src/features/tasks/AiSuggestionReview.tsx`
- `src/features/tasks/TaskConfirmedSummary.tsx`
- `src/features/tasks/TaskFormPanel.tsx`
- `.env.example`

### Criterios de aceptacion

- El usuario puede solicitar una sugerencia ICE desde el formulario.
- La UI muestra carga mientras espera la respuesta.
- La UI muestra impact, confidence, ease, `iceScore` y justificacion si la respuesta es valida.
- El usuario puede aceptar o modificar manualmente la sugerencia.
- Si la IA falla, el usuario puede completar la tarea manualmente.
- Al confirmar, aparece el resumen de tarea creada.
- La tarea confirmada queda visible en el listado.

### Dependencias

- Tarea 4.
