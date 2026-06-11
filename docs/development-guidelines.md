# Guia tecnica de desarrollo frontend

## 1. Estructura de carpetas

| Ruta | Uso |
|---|---|
| `src/app/` | Configuracion raiz de la aplicacion. |
| `src/components/` | Componentes reutilizables sin logica de negocio pesada. |
| `src/features/` | Funcionalidad agrupada por dominio. |
| `src/features/tasks/` | Todo lo especifico de tareas. |
| `src/hooks/` | Hooks reutilizables entre features. |
| `src/services/` | Clientes y llamadas a APIs externas. |
| `src/types/` | Tipos compartidos de TypeScript. |
| `src/utils/` | Funciones puras y helpers pequenos. |
| `src/theme/` | Tema Material UI y tokens visuales. |
| `src/assets/` | Recursos estaticos usados por la app. |

### Reglas

- [ ] Mantener `App.tsx` como composicion raiz.
- [ ] Crear carpetas por feature solo cuando haya varias piezas relacionadas.
- [ ] Evitar carpetas vacias o anticipadas.
- [ ] Colocar codigo cerca de donde se usa.
- [ ] Compartir solo lo que se reutiliza de verdad.
- [ ] Separar UI, estado, servicios y tipos.
- [ ] No crear capas genericas sin necesidad real.
- [ ] Usar `index.ts` solo si simplifica imports.
- [ ] Evitar imports circulares.
- [ ] Mantener nombres de carpetas en `kebab-case`.

## 2. Convenciones de nombres

| Elemento | Convencion | Ejemplo |
|---|---|---|
| Componentes | `PascalCase` | `TaskForm.tsx` |
| Hooks | `useCamelCase` | `useTasks.ts` |
| Servicios | `camelCase.service.ts` | `ai.service.ts` |
| Tipos | `PascalCase` | `Task` |
| Utilidades | `camelCase` | `calculateIceScore` |
| Constantes | `UPPER_SNAKE_CASE` | `ICE_MIN_VALUE` |
| Props | `ComponentProps` | `TaskItemProps` |
| Eventos | `handleAction` | `handleSubmit` |
| Booleans | `is/has/can` | `isLoading` |
| Tests | Mismo nombre + `.test` | `ice.test.ts` |

### Reglas

- [ ] Nombrar por intencion, no por implementacion.
- [ ] Evitar abreviaturas ambiguas.
- [ ] Usar ingles en codigo.
- [ ] Usar espanol solo en textos visibles si el producto lo requiere.
- [ ] No usar prefijos como `I` para interfaces.
- [ ] Preferir `type` salvo necesidad clara de `interface`.
- [ ] Nombrar archivos igual que su export principal.
- [ ] Evitar nombres genericos como `helpers.ts`.
- [ ] Mantener imports ordenados por cercania.
- [ ] No mezclar varios componentes principales en un archivo.

## 3. Organizacion de componentes

| Tipo | Responsabilidad |
|---|---|
| Page/View | Componer la pantalla y conectar estado principal. |
| Feature component | Resolver una parte funcional del dominio. |
| UI component | Mostrar datos y emitir eventos simples. |
| Form component | Controlar campos, validacion local y submit. |
| List component | Renderizar colecciones y estados vacios. |
| Item component | Mostrar una entidad y sus acciones. |
| Feedback component | Mostrar carga, error o confirmacion. |
| Layout component | Ordenar estructura visual sin negocio. |
| Provider | Exponer contexto cuando sea imprescindible. |
| Dialog | Gestionar interacciones modales acotadas. |

### Reglas

- [ ] Un componente debe tener una responsabilidad clara.
- [ ] Pasar datos por props antes de crear contexto.
- [ ] Mantener componentes pequenos y legibles.
- [ ] Extraer componentes cuando reduzca complejidad real.
- [ ] Usar Material UI como base visual.
- [ ] Evitar estilos inline salvo casos puntuales.
- [ ] Usar `sx` para ajustes locales simples.
- [ ] Usar tema MUI para decisiones repetidas.
- [ ] Evitar componentes contenedor innecesarios.
- [ ] No mezclar llamadas API dentro de componentes UI puros.

## 4. Uso de hooks

| Hook | Uso permitido |
|---|---|
| `useState` | Estado local simple. |
| `useEffect` | Sincronizacion con efectos externos. |
| `useMemo` | Calculos derivados costosos o referencias estables. |
| `useCallback` | Callbacks pasados a hijos memoizados. |
| `useRef` | Referencias mutables sin render. |
| Custom hook | Reutilizar logica con estado o efectos. |

### Reglas

- [ ] Crear hooks custom solo si hay reutilizacion o claridad.
- [ ] Nombrar todos los hooks con prefijo `use`.
- [ ] Mantener efectos pequenos y con dependencia completa.
- [ ] No usar `useEffect` para calculos derivados simples.
- [ ] Cancelar o ignorar respuestas async obsoletas.
- [ ] Evitar hooks que mezclen dominios distintos.
- [ ] Devolver objetos cuando haya muchos valores.
- [ ] Devolver tuplas solo en patrones muy claros.
- [ ] No ocultar efectos globales en hooks ambiguos.
- [ ] Mantener hooks sin dependencias visuales de MUI.

## 5. Gestion del estado

| Estado | Ubicacion |
|---|---|
| Campo de formulario | Componente del formulario. |
| Lista de tareas | View o hook de feature. |
| Ordenacion | View o hook de feature. |
| Carga API | Hook o componente que dispara la llamada. |
| Error API | Junto a la llamada que lo genera. |
| Preferencias locales | Hook especifico y `localStorage`. |
| Tema visual | Theme Provider de MUI. |
| Estado derivado | Calculo, no estado duplicado. |

### Reglas

- [ ] Empezar con `useState`.
- [ ] Usar `useReducer` solo si las transiciones crecen.
- [ ] Evitar librerias globales de estado al inicio.
- [ ] Mantener el estado en el ancestro comun mas cercano.
- [ ] No duplicar datos calculables.
- [ ] Normalizar solo si simplifica actualizaciones.
- [ ] Persistir en `localStorage` solo datos no sensibles.
- [ ] Sincronizar persistencia en un hook aislado.
- [ ] Evitar estado global para modales simples.
- [ ] Mantener actualizaciones inmutables.

## 6. Gestion de llamadas API

| Pieza | Norma |
|---|---|
| Cliente | Centralizar en `src/services/`. |
| Fetch | Usar `fetch` nativo por defecto. |
| Env vars | Usar prefijo `VITE_`. |
| Respuesta | Validar forma minima antes de usar. |
| Errores | Convertir a mensajes controlados. |
| Timeouts | Aplicar si la API puede bloquear UX. |
| Parsing | Aislar parseo de respuestas IA. |
| Tipos | Tipar request y response. |
| Secretos | No guardar claves reales en frontend. |
| Reintentos | Evitar salvo necesidad explicita. |

### Reglas

- [ ] No llamar APIs desde componentes UI puros.
- [ ] Mantener servicios sin dependencias de React.
- [ ] Devolver datos ya adaptados al dominio.
- [ ] No exponer detalles del proveedor a toda la app.
- [ ] Controlar respuestas no JSON.
- [ ] Ajustar valores externos al rango valido.
- [ ] Registrar solo informacion no sensible.
- [ ] Evitar SDKs si `fetch` basta.
- [ ] Mantener la API key en `.env.local`.
- [ ] Documentar variables necesarias en `.env.example`.

## 7. Manejo de errores y cargas

| Caso | Tratamiento |
|---|---|
| Carga inicial | Indicador simple. |
| Accion puntual | Loading en boton afectado. |
| Lista vacia | Mensaje de estado vacio. |
| Error API | Alert de MUI con accion posible. |
| Error validacion | Mensaje junto al campo. |
| Error inesperado | Mensaje generico recuperable. |
| Respuesta invalida | Mantener edicion manual disponible. |
| Accion destructiva | Confirmar solo si hay riesgo real. |

### Reglas

- [ ] La UI no debe quedarse bloqueada sin feedback.
- [ ] Cada accion async debe tener estado de carga.
- [ ] Los errores deben ser comprensibles para el usuario.
- [ ] No mostrar trazas tecnicas en pantalla.
- [ ] Permitir continuar manualmente si falla la IA.
- [ ] Limpiar errores al reintentar.
- [ ] Deshabilitar botones solo mientras sea necesario.
- [ ] Evitar multiples loaders compitiendo.
- [ ] Mantener estados vacios utiles y breves.
- [ ] No ocultar errores silenciosamente.

## 8. Librerias aprobadas

| Libreria | Uso |
|---|---|
| `react` | UI principal. |
| `react-dom` | Render en navegador. |
| `typescript` | Tipado estatico. |
| `@mui/material` | Componentes Material UI. |
| `@mui/icons-material` | Iconos Material. |
| `@emotion/react` | Requisito de MUI. |
| `@emotion/styled` | Requisito de MUI. |
| `vite` | Build y desarrollo. |
| `vitest` | Tests unitarios si se anaden. |
| `@testing-library/react` | Tests de componentes si se anaden. |

### Reglas

- [ ] No anadir librerias sin necesidad clara.
- [ ] Preferir APIs nativas del navegador.
- [ ] Revisar si MUI ya cubre el caso.
- [ ] Evitar librerias grandes para problemas pequenos.
- [ ] No usar librerias de estado global por defecto.
- [ ] No usar routers si la app sigue en una pantalla.
- [ ] No usar cliente HTTP externo si `fetch` basta.
- [ ] No usar librerias de formularios para formularios simples.
- [ ] Anadir dependencias solo con motivo documentado.
- [ ] Eliminar dependencias no usadas.
