# Guia permanente para Codex

## Alcance Del Proyecto

- Este proyecto es una aplicacion web React para gestionar tareas ToDo priorizadas con el modelo ICE.
- Mantener el MVP simple y didactico para estudiantes de React.
- La aplicacion debe funcionar sin backend.
- No incorporar autenticacion, roles, multiusuario, base de datos, paginacion, tags, filtros, adjuntos, comentarios, notificaciones ni sincronizacion entre dispositivos.
- Resolver la experiencia principal en una sola pantalla.
- No anadir rutas adicionales mientras la aplicacion siga siendo de pantalla unica.
- Mantener visibles las tareas completadas en la lista.
- Permitir que el usuario pueda trabajar manualmente aunque la IA no este disponible.

## Stack Permitido

- Usar React como libreria de UI.
- Usar TypeScript para el tipado estatico.
- Usar Vite como entorno de desarrollo y build.
- Usar Material UI como base visual.
- Usar `@mui/icons-material` para iconos cuando sean necesarios.
- Usar `@emotion/react` y `@emotion/styled` solo como soporte de Material UI.
- Usar `fetch` nativo para llamadas HTTP.
- Usar Vitest y Testing Library solo si se anaden tests.
- No anadir dependencias nuevas sin una necesidad clara y documentada.
- Preferir APIs nativas del navegador antes que librerias externas.

## Modelo Funcional

- Una tarea debe tener titulo, descripcion, estado, valores ICE y fecha de creacion.
- El titulo de la tarea es obligatorio.
- La descripcion es obligatoria para solicitar una sugerencia ICE con IA.
- Los valores `impact`, `confidence` y `ease` deben estar entre 1 y 10.
- Calcular `iceScore` con la formula `impact * confidence * ease`.
- Recalcular `iceScore` cada vez que cambie `impact`, `confidence` o `ease`.
- Permitir crear, visualizar, editar, completar, reabrir y eliminar tareas.
- Permitir ordenar tareas por mayor ICE, menor ICE y pendientes primero.
- Permitir editar manualmente los valores ICE sugeridos por IA.
- Ajustar al rango 1-10 cualquier valor ICE externo que venga fuera de rango.

## Arquitectura Frontend

- Mantener `App.tsx` como composicion raiz.
- Usar `src/app/` para configuracion raiz de la aplicacion.
- Usar `src/features/tasks/` para todo lo especifico del dominio de tareas.
- Usar `src/components/` para componentes reutilizables sin logica de negocio pesada.
- Usar `src/hooks/` para hooks reutilizables entre features.
- Usar `src/services/` para clientes y llamadas a APIs externas.
- Usar `src/types/` para tipos compartidos.
- Usar `src/utils/` para funciones puras y helpers pequenos.
- Usar `src/theme/` para tema Material UI y tokens visuales.
- Usar `src/assets/` para recursos estaticos.
- Crear carpetas por feature solo cuando haya varias piezas relacionadas.
- Evitar carpetas vacias o anticipadas.
- Colocar el codigo cerca de donde se usa.
- Compartir solo lo que se reutiliza de verdad.
- Separar UI, estado, servicios y tipos.
- Evitar imports circulares.
- Usar `index.ts` solo si simplifica imports.

## Componentes

- Cada componente debe tener una responsabilidad clara.
- Separar componentes de pantalla, feature, UI, formulario, lista, item, feedback, layout, provider y dialog segun su responsabilidad real.
- Pasar datos por props antes de crear contexto.
- No mezclar llamadas API dentro de componentes UI puros.
- Mantener componentes pequenos y legibles.
- Extraer componentes solo cuando reduzca complejidad real.
- No mezclar varios componentes principales en un mismo archivo.
- Reutilizar `TaskFormPanel` para creacion y edicion cuando mantenga la simplicidad.
- Mostrar estados vacios, carga, error, revision IA y tarea completada cuando correspondan.
- Usar Material UI como base de los controles y feedback visual.

## Estado Y Hooks

- Empezar con `useState` para estado local simple.
- Usar `useReducer` solo si las transiciones de estado crecen de forma clara.
- Mantener el estado en el ancestro comun mas cercano.
- No duplicar datos que puedan calcularse.
- Mantener actualizaciones de estado inmutables.
- Crear hooks custom solo si aportan reutilizacion o claridad.
- Nombrar todos los hooks con prefijo `use`.
- Mantener efectos pequenos y con dependencias completas.
- No usar `useEffect` para calculos derivados simples.
- Cancelar o ignorar respuestas async obsoletas.
- Mantener hooks reutilizables sin dependencias visuales de Material UI.
- Persistir en `localStorage` solo datos locales no sensibles.
- Aislar la sincronizacion con `localStorage` en un hook especifico si se usa.

## Servicios E IA

- Centralizar llamadas a APIs externas en `src/services/`.
- Mantener servicios sin dependencias de React.
- Devolver desde los servicios datos ya adaptados al dominio.
- No exponer detalles del proveedor de IA por toda la aplicacion.
- Tipar requests y responses.
- Validar una forma minima de la respuesta antes de usarla.
- Controlar respuestas no JSON.
- Aislar el parseo de respuestas de IA.
- Convertir errores tecnicos en mensajes controlados para la UI.
- Mantener la API key en `.env.local`.
- Documentar variables necesarias en `.env.example`.
- No guardar claves reales ni datos sensibles en el frontend.
- No registrar informacion sensible en consola.
- Evitar SDKs si `fetch` cubre el caso.

## Errores Y Cargas

- Cada accion async debe mostrar estado de carga.
- La UI no debe quedar bloqueada sin feedback.
- Mostrar loading en el boton o panel afectado por la accion.
- Mostrar errores de validacion junto al campo correspondiente.
- Mostrar errores de API con feedback claro y recuperable.
- No mostrar trazas tecnicas al usuario.
- Limpiar errores al reintentar una accion.
- Deshabilitar botones solo mientras sea necesario.
- Mantener disponible la edicion manual si falla la IA.
- No ocultar errores silenciosamente.
- Usar confirmacion para acciones destructivas solo si hay riesgo real.

## UI Y Experiencia

- La pantalla principal debe incluir cabecera, formulario, lista, control de ordenacion y feedback.
- Mostrar un estado inicial sin tareas.
- Mostrar titulo, descripcion, estado, valores ICE, puntuacion total y justificacion IA cuando exista.
- Usar textos visibles en espanol si forman parte del producto.
- Usar codigo, nombres de archivos, tipos y funciones en ingles.
- Usar `sx` para ajustes locales simples.
- Usar el tema de Material UI para decisiones visuales repetidas.
- Evitar estilos inline salvo casos puntuales.
- Mantener mensajes de error breves y comprensibles.
- No convertir el MVP en una landing page ni en una app multipantalla.

## Convenciones De Codigo

- Aplicar clean code de forma verificable.
- Nombrar por intencion, no por implementacion.
- Usar componentes en `PascalCase`.
- Usar hooks en `useCamelCase`.
- Usar servicios con formato `camelCase.service.ts`.
- Usar tipos en `PascalCase`.
- Usar constantes en `UPPER_SNAKE_CASE`.
- Nombrar props como `ComponentProps`.
- Nombrar handlers como `handleAction`.
- Nombrar booleanos con prefijos `is`, `has` o `can`.
- Nombrar tests con el mismo nombre del modulo y sufijo `.test`.
- Evitar abreviaturas ambiguas.
- Preferir `type` salvo necesidad clara de `interface`.
- No usar prefijo `I` para interfaces.
- Nombrar archivos igual que su export principal.
- Evitar archivos genericos como `helpers.ts`.
- Mantener nombres de carpetas en `kebab-case`.
- Mantener imports ordenados por cercania.
- Anadir comentarios solo cuando expliquen una decision no obvia.

## Flujo De Trabajo De Codex

- Analizar la documentacion de `docs/` antes de proponer reglas o cambios estructurales.
- No inventar arquitectura que no este documentada o ya exista en el codigo.
- Antes de ejecutar una tarea grande, dividirla en pasos pequenos y verificables.
- Proponer el plan al usuario antes de cambios amplios o estructurales.
- No realizar refactors amplios sin aprobacion previa.
- Hacer cambios pequenos, localizados y faciles de revisar.
- Respetar la estructura y convenciones documentadas.
- No introducir tareas concretas ni requisitos temporales en este archivo.
- Verificar los cambios con tests, lint o revision manual cuando sea posible.
- Si aparece una inconsistencia arquitectonica, documentarla como observacion y no convertirla en regla.

## Observaciones Arquitectonicas

- La documentacion describe una aplicacion de una sola pantalla y tambien muestra la raiz `/` en el flujo de navegacion; esto debe interpretarse como punto de entrada, no como necesidad de router.
- La formula principal documentada para ICE es multiplicacion, aunque se menciona el promedio como posible variante didactica; usar multiplicacion salvo decision explicita del curso.
- La documentacion acepta llamadas IA desde React por simplicidad didactica, pero advierte que las claves expuestas en navegador no son seguras para produccion.
- El repositorio documenta la arquitectura prevista, pero no contiene todavia codigo fuente de la aplicacion.
