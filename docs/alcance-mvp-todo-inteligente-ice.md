# Alcance funcional del MVP: Gestor de Tareas Inteligente con modelo ICE

## 1. Objetivo del MVP

Construir una aplicacion web sencilla en React que permita gestionar tareas tipo ToDo y priorizarlas automaticamente mediante el modelo ICE:

- **Impact**: impacto potencial de completar la tarea.
- **Confidence**: confianza en que la tarea aportara valor.
- **Ease**: facilidad de ejecucion.

El MVP debe ser simple y apropiado para un curso de React, priorizando componentes, estado local, formularios, renderizado condicional, manejo de eventos y consumo basico de una API externa.

## 2. Descripcion general

La aplicacion permitira al usuario crear tareas a partir de una descripcion textual. A partir de esa descripcion, el sistema podra calcular una puntuacion ICE usando una API gratuita de IA.

El usuario podra revisar la puntuacion propuesta, editarla manualmente si lo desea y ordenar las tareas segun su prioridad.

No se incluira backend, autenticacion, persistencia real, paginacion, multiusuario, tags ni filtros de tareas.

## 3. Publico objetivo

El MVP esta pensado para estudiantes de React que ya conocen o estan aprendiendo:

- Componentes funcionales.
- Props.
- Estado con `useState`.
- Efectos con `useEffect`.
- Formularios controlados.
- Listas y renderizado condicional.
- Consumo de APIs con `fetch`.
- Separacion basica de componentes.

## 4. Alcance incluido

### 4.1 Gestion de tareas

La aplicacion permitira:

- Crear una nueva tarea con titulo y descripcion.
- Visualizar una lista de tareas.
- Marcar una tarea como completada o pendiente.
- Editar titulo, descripcion y valores ICE.
- Eliminar una tarea.
- Ver el estado de cada tarea.

### 4.2 Calculo ICE

Cada tarea tendra tres valores numericos:

- `impact`: valor de 1 a 10.
- `confidence`: valor de 1 a 10.
- `ease`: valor de 1 a 10.

La puntuacion final ICE se calculara con la formula:

```text
ICE = Impact x Confidence x Ease
```

Tambien se puede mostrar una version normalizada o simplificada si el curso lo requiere, por ejemplo:

```text
ICE promedio = (Impact + Confidence + Ease) / 3
```

Para el MVP se recomienda usar la multiplicacion como formula principal porque genera una diferencia mas clara entre tareas prioritarias y tareas de bajo valor.

### 4.3 Calculo automatico con IA

El usuario podra pulsar un boton para solicitar a una API de IA que estime los valores de `impact`, `confidence` y `ease` a partir de la descripcion de la tarea.

La IA debera devolver una respuesta estructurada, preferiblemente JSON:

```json
{
  "impact": 8,
  "confidence": 7,
  "ease": 6,
  "reason": "La tarea parece tener impacto alto, confianza media-alta y dificultad moderada."
}
```

La aplicacion mostrara:

- Los tres valores ICE calculados.
- La puntuacion total.
- Una breve justificacion generada por la IA.

El usuario podra aceptar los valores sugeridos o modificarlos manualmente.

### 4.4 API de IA gratuita

El MVP debera usar una API de IA gratuita o con plan gratuito. Para mantener el desarrollo simple, se recomienda que la llamada se haga directamente desde React.

Opciones posibles:

- **Google Gemini API** con free tier.
- **Groq API** con modelos abiertos y plan gratuito.
- **OpenRouter** con modelos gratuitos disponibles.

Para un curso de React, la integracion debe mantenerse sencilla y adecuada para un ejercicio didactico.

> Nota: al no existir backend, cualquier clave usada desde el navegador quedara expuesta. Esto es aceptable solo para un ejercicio didactico, usando una clave de prueba y sin datos sensibles.

### 4.5 Ordenacion y prioridad

La lista de tareas podra ordenarse por:

- Mayor puntuacion ICE.
- Menor puntuacion ICE.
- Estado: pendientes primero.

No se incluira paginacion.

### 4.6 Persistencia local opcional

Aunque el MVP no tendra persistencia real, se podra usar `localStorage` de forma opcional para evitar perder los datos al recargar la pagina durante la practica.

Esta persistencia debe considerarse local, temporal y no equivalente a una base de datos.

## 5. Alcance excluido

El MVP no incluye:

- Backend.
- Autenticacion.
- Persistencia real en base de datos.
- Paginacion.
- Multiusuario.
- Tags.
- Filtros de tareas.
- Roles o permisos.
- Sincronizacion entre dispositivos.
- Notificaciones.
- Fechas limite avanzadas.
- Adjuntos.
- Comentarios.
- Historial de cambios.
- Integraciones externas con calendarios o herramientas de productividad.

## 6. Modelo de datos propuesto

Una tarea puede representarse con la siguiente estructura:

```js
{
  id: "task-001",
  title: "Preparar presentacion del curso",
  description: "Crear una presentacion introductoria sobre componentes en React",
  completed: false,
  impact: 8,
  confidence: 7,
  ease: 6,
  iceScore: 336,
  aiReason: "Tiene impacto alto para los estudiantes y una dificultad moderada.",
  createdAt: "2026-06-09T10:00:00.000Z"
}
```

## 7. Pantallas principales

### 7.1 Pantalla principal

La aplicacion puede resolverse en una sola pantalla, sin rutas.

Debe contener:

- Cabecera con el nombre de la aplicacion.
- Formulario para crear una tarea.
- Boton para calcular ICE con IA.
- Lista de tareas.
- Control de ordenacion.

### 7.2 Formulario de tarea

Campos recomendados:

- Titulo.
- Descripcion.
- Impact.
- Confidence.
- Ease.

Acciones:

- Crear tarea.
- Calcular ICE con IA.
- Limpiar formulario.

### 7.3 Lista de tareas

Cada tarea debe mostrar:

- Titulo.
- Descripcion.
- Estado.
- Impact.
- Confidence.
- Ease.
- Puntuacion ICE total.
- Justificacion de IA, si existe.

Acciones por tarea:

- Completar o reabrir.
- Editar.
- Eliminar.

## 8. Flujo principal de uso

1. El usuario escribe el titulo y la descripcion de una tarea.
2. El usuario pulsa "Calcular ICE con IA".
3. La aplicacion envia la descripcion a la API de IA.
4. La API devuelve `impact`, `confidence`, `ease` y una justificacion.
5. La aplicacion rellena los valores ICE en el formulario.
6. El usuario revisa o modifica los valores.
7. El usuario guarda la tarea.
8. La tarea aparece en la lista con su puntuacion ICE.
9. El usuario ordena la lista para identificar las tareas mas prioritarias.

## 9. Reglas funcionales

- El titulo de la tarea es obligatorio.
- La descripcion es obligatoria para calcular ICE con IA.
- Los valores ICE deben estar entre 1 y 10.
- Si la IA devuelve valores fuera de rango, la aplicacion debe ajustarlos al rango permitido.
- Si falla la llamada a la API, se debe mostrar un mensaje de error simple.
- El usuario debe poder introducir los valores ICE manualmente aunque la IA no este disponible.
- La puntuacion ICE debe recalcularse cuando cambie cualquiera de los tres valores.
- Las tareas completadas deben seguir visibles en la lista.

## 10. Estados de interfaz

La aplicacion debera contemplar:

- Estado inicial sin tareas.
- Formulario vacio.
- Cargando calculo de IA.
- Error al calcular ICE.
- Lista con tareas.
- Tarea completada.
- Tarea en modo edicion.

## 11. Criterios de aceptacion

El MVP se considerara completo cuando:

- Se puedan crear, visualizar, editar, completar y eliminar tareas.
- Cada tarea tenga valores `impact`, `confidence` y `ease`.
- La aplicacion calcule correctamente la puntuacion ICE.
- Se pueda calcular ICE automaticamente a partir de la descripcion usando una API de IA gratuita.
- El usuario pueda modificar manualmente los valores sugeridos por la IA.
- Se puedan ordenar tareas por puntuacion ICE.
- La aplicacion funcione sin backend.
- La aplicacion sea comprensible para estudiantes de React.

## 12. Priorizacion del desarrollo

### Fase 1: Base ToDo

- Crear proyecto React.
- Crear formulario de tareas.
- Mostrar lista de tareas.
- Completar y eliminar tareas.

### Fase 2: Modelo ICE

- Anadir campos `impact`, `confidence` y `ease`.
- Calcular `iceScore`.
- Mostrar prioridad visual.
- Ordenar por ICE.

### Fase 3: IA

- Conectar con una API gratuita.
- Enviar descripcion de tarea.
- Parsear respuesta JSON.
- Mostrar justificacion.
- Gestionar estados de carga y error.

### Fase 4: Pulido didactico

- Mejorar mensajes de error.
- Revisar validaciones.
- Opcional: guardar en `localStorage`.

## 13. Riesgos y consideraciones

- Al no haber backend, la API key sera visible en el navegador.
- Las APIs gratuitas pueden tener limites de uso.
- La respuesta de la IA puede no venir siempre en JSON valido.
- El usuario debe poder corregir manualmente los valores para no depender totalmente de la IA.
- El alcance debe mantenerse simple para que el foco del curso siga siendo React.

## 14. Fuera del MVP pero posibles mejoras futuras

- Persistencia real con base de datos.
- Backend para proteger la API key.
- Autenticacion.
- Usuarios multiples.
- Tags o categorias.
- Fechas limite.
- Dashboard de productividad.
- Exportacion de tareas.
- Integracion con calendario.
- Recomendaciones automaticas de siguiente tarea.
