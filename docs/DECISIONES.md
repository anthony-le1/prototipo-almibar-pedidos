# Decisiones de Almíbar

Son **propuestas** hasta que Anthony las confirme. Al aprobar una, cambia su estado a «Aprobada» y anota la fecha. Vuelve al [README](../README.md).

| # | Decisión | Motivo | Estado |
|---|---|---|---|
| D-01 | Python con FastAPI | Suma un stack distinto al portafolio y acerca el proyecto al análisis de datos | Aprobada 2026-12-25 |
| D-02 | Jinja2 y HTMX, sin una aplicación aparte para las pantallas | Reutiliza el prototipo y consume menos memoria. Si las pantallas crecen, se evalúa React | Propuesta |
| D-03 | `negocio_id` y RLS en todas las tablas desde el inicio | Añadirlo después obliga a migrar todo | Propuesta |
| D-04 | Las reglas críticas viven en PostgreSQL | Una validación solo en pantalla se puede saltar | Propuesta |
| D-05 | n8n solo envía avisos y tareas; no escribe en la base | Si falla, el sistema sigue atendiendo | Propuesta |
| D-06 | Un servidor propio con Docker Compose | Un solo costo y mismo entorno en local. A cambio, el mantenimiento es nuestro | Propuesta |
| D-07 | El cupo se cuenta en **fundas**, no en pedidos | Cuarenta fundas de un pedido ocupan más que cinco pedidos de una | Propuesta |
| D-08 | Más de 20 fundas: un día de anticipación y franja completa | Un pedido de escuela no debe frenar al resto | Propuesta |
| D-09 | El pago es en caja al retirar | Cobrar en línea trae contracargos, comisiones y otra integración | Propuesta |
| D-10 | El número se reinicia cada día | Es corto y fácil de leer en la pantalla | Propuesta |
| D-11 | Sin modelo de IA | El menú resuelve todo el flujo; un modelo agregaría costo y obligaciones | Propuesta |

### La D-01 con más detalle

| Opción | A favor | En contra |
|---|---|---|
| **FastAPI + PostgreSQL + n8n** (elegida) | Aprendizaje nuevo y control total | Acceso, respaldos y servidor se construyen desde cero |
| Next.js + Supabase, como Trufa | Reutiliza acceso, auditoría y avisos ya probados; se termina antes | No aporta un stack nuevo |

Anthony eligió la primera el 2026-12-25. Si aparece un cliente con prisa, se vuelve a revisar.

## Preguntas para el primer cliente

- [ ] ¿Cuántas fundas arma el equipo en media hora, en un día normal y en temporada?
- [ ] ¿Hay ventanilla o un espacio separado para retirar? Sin eso, la fila solo cambia de lugar.
- [ ] ¿Cuántos pedidos no se retiran? Define si hace falta un anticipo.
- [ ] ¿Venden solo tamaños fijos o el cliente arma su mezcla?
- [ ] ¿Quién mira la pantalla de armado y en qué equipo?
- [ ] ¿Cómo registran hoy las ventas y qué necesita contabilidad?

## Pendientes generales

- [ ] Revisar en SENADI que el nombre Almíbar esté disponible.
- [ ] Releer la licencia de n8n antes de firmar.
- [ ] Contrato y anticipo antes de cargar datos reales.
