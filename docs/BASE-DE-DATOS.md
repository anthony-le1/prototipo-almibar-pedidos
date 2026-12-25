# Base de datos de Almíbar

Diseño propuesto para PostgreSQL 16. Vuelve al [README](../README.md).

Las reglas críticas ya están escritas en [`sql/reglas.sql`](sql/reglas.sql) y tienen sus pruebas en [`sql/pruebas.sql`](sql/pruebas.sql). Las demás tablas se crean al construir.

## Convenciones

- Llave primaria `uuid`. `negocio_id` en toda tabla de negocio; en la lista de abajo no se repite.
- Las llaves foráneas incluyen `negocio_id`, para que nada apunte a datos ajenos.
- Dinero en `numeric(10,2)`; momentos en `timestamptz`; días en `date`. Zona horaria: `America/Guayaquil`.
- Nombres en español y `snake_case`.
- La aplicación se conecta con un rol que **no es dueño** de las tablas y no puede borrar.

## Tablas

| Tabla | Campos principales |
|---|---|
| **negocios** | nombre, zona horaria |
| **usuarios** | nombre, correo, clave con hash, rol (`equipo` / `gerencia`), activo |
| **temporadas** | nombre, desde, hasta, colores, activa |
| **productos** | nombre, piezas, precio, activo |
| **franjas** | fecha, hora, cupo |
| **contadores** | fecha, último número |
| **pedidos** | franja, número, fundas, nombre, celular, canal, estado, clave de envío, anulado |
| **pedido_items** | pedido, producto, cantidad, precio copiado |
| **avisos** | pedido, tipo, estado, intentos |
| **consentimientos** | celular, finalidad, versión del texto, canal, fecha, baja |
| **auditoria** | usuario, acción, registro, detalle — **solo insert** |

## Qué impide la base

| Riesgo | Cómo se evita | Qué pasa en la prueba |
|---|---|---|
| Dos personas toman el último cupo | `crear_pedido()` bloquea la fila de la franja | 30 pedidos simultáneos de 3 fundas: entran 6 y quedan 18 de 20 |
| El cliente toca dos veces «Confirmar» | Clave única por envío | Devuelve el mismo número |
| El equipo toca dos veces «Marcar listo» | `avanzar_pedido()` recibe el estado que veía la pantalla | El segundo toque se rechaza |
| Un aviso se envía dos veces | `unique (pedido_id, tipo)` | Un solo aviso |
| Un negocio ve pedidos de otro | RLS por `negocio_id` | Ve cero filas |
| Alguien borra un pedido | La aplicación no tiene permiso `delete` | Rechazado |

## Cómo sabe la base quién pregunta

FastAPI abre cada petición en una transacción y fija el contexto a partir de la sesión, nunca de lo que envía el navegador:

```sql
begin;
select set_config('app.negocio_id', '<uuid de la sesión>', true);
-- consultas de la petición
commit;
```

El `true` final borra el valor al terminar. Así una conexión reutilizada no arrastra el permiso de otra persona. Sin contexto, no se ve ninguna fila.

## Ejecutar las pruebas

Con Docker, desde la raíz del repositorio:

```bash
docker run --rm -d --name almibar-db -e POSTGRES_PASSWORD=local -v "$PWD/docs/sql:/sql" postgres:16
docker exec almibar-db sh -c 'until pg_isready -h 127.0.0.1 -q; do sleep 1; done'
docker exec almibar-db psql -U postgres -v ON_ERROR_STOP=1 -q -f /sql/reglas.sql
docker exec almibar-db psql -U postgres -q -f /sql/pruebas.sql
docker stop almibar-db
```

La segunda parte imprime `ok` por cada regla y se detiene en el primer fallo.
