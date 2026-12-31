# Almíbar

Pedidos y retiro sin fila para confiterías, panaderías y locales con temporadas fuertes: **pedido con hora de retiro**, **armado por el equipo**, **pantalla de números** y **avisos por WhatsApp**.

**Estado:** prototipo visual terminado y cimientos escritos · la construcción todavía no empieza · **Actualizado:** 2026-12-25

![Portada de Almíbar](docs/portada.jpg)

**Stack:** Python · FastAPI · PostgreSQL · n8n · Docker · HTMX

## Contenido

[Qué resuelve](#qué-resuelve) · [Pilares](#pilares) · [Diseño](#diseño) · [Arquitectura](#arquitectura) · [Tecnologías](#tecnologías) · [Módulos](#módulos) · [Roles](#roles) · [Modelo de datos](#modelo-de-datos) · [Seguridad](#seguridad-y-datos-personales) · [Costos](#ambientes-y-costos) · [Plan](#plan-de-construcción)

**En archivos aparte**

- [Estado](docs/ESTADO.md): qué existe y qué sigue; se lee primero
- [Base de datos](docs/BASE-DE-DATOS.md): tablas, reglas y [SQL ya probado](docs/sql/reglas.sql)
- [Decisiones](docs/DECISIONES.md): qué se propone, por qué y qué falta preguntar
- [Seguridad](docs/SEGURIDAD.md): aislamiento, n8n, respaldos e incidentes
- [Cumplimiento](docs/CUMPLIMIENTO.md): datos personales y lista previa a la primera venta
- [Contrato, borrador](docs/legal/CONTRATO-BORRADOR.md): para revisar con un abogado
- [CLAUDE.md](CLAUDE.md): reglas para trabajar en este repositorio
- [Prototipo](docs/PROTOTIPO.md): cómo abrirlo, manual de uso y créditos

## Qué resuelve

En temporada, el cliente hace una fila para pedir, otra para pagar y espera a que armen su funda. El equipo arma sin saber cuánto falta ni para qué hora.

**La regla que no se puede romper:** una hora nunca acepta más fundas que su cupo, aunque lleguen treinta pedidos en el mismo segundo.

**Antes de construir:** observar una o dos panaderías alrededor del 6 de enero y contar fila y minutos de espera. Es un producto de temporada: conviene confirmar que el negocio lo pagaría todo el año.

## Pilares

1. **El celular reemplaza la fila.** Se elige la funda, la cantidad y la hora; llega un número.
2. **El cupo es real.** La base bloquea la franja mientras registra el pedido.
3. **Una sola lista para armar.** El total por tamaño dice cuánto preparar; cada pedido tiene un botón con el siguiente paso.
4. **Sirve todo el año.** Reyes, San Valentín, Día de la Madre, Finados y Navidad son temporadas del mismo sistema.
5. **Pocos datos.** Nombre y celular. En la pantalla del local solo salen números.
6. **Nada se borra.** Un pedido se anula con motivo.

## Diseño

> El prototipo es la referencia visual. Si no coincide con esta sección, manda el [registro de cambios](#registro-de-cambios-de-diseño); si el cambio no está anotado, manda el prototipo.

![Animación de la portada de Almíbar](docs/pantallas/animacion.gif)

El GIF va a pocos cuadros para que pese poco; en el prototipo el movimiento es fluido.

**Estilo:** lujo minimalista y serio. Fondo hueso, letra clásica de alto contraste, casi sin cajas y un solo objeto protagonista: el frasco.

**Frase de portada:** Pide desde tu celular. Retira sin fila.

### Color

![Paleta de Almíbar](docs/pantallas/paleta.svg)

| Nombre | Valor | Dónde se usa |
|---|---|---|
| `hueso` | `#ECEAE4` | Fondo general |
| `papel` | `#FAF9F6` | Campos y etiqueta del frasco |
| `negro` | `#17130F` | Texto, botón principal y pantalla del local |
| `tinta-suave` | `#5E574F` | Texto secundario |
| `linea` | `#CFCAC0` | Separadores decorativos |
| `borde-control` | `#8A8377` | Bordes de opciones y campos |
| `vino` | `#6B1E2B` | Confirmar pedido, foco y estado «Armando» |
| `listo` | `#2F5D3A` | Estado «Listo» |

Contraste calculado con la fórmula de WCAG 2.2:

| Uso | Colores | Contraste | Resultado |
|---|---|---|---|
| Texto | `#17130F` sobre `#ECEAE4` | 15,4:1 | Cumple para texto |
| Texto secundario | `#5E574F` sobre `#ECEAE4` | 5,9:1 | Cumple para texto |
| Botón de confirmar | `#FFFFFF` sobre `#6B1E2B` | 11,4:1 | Cumple para texto |
| Estado listo | `#2F5D3A` sobre `#ECEAE4` | 6,4:1 | Cumple para texto |
| Borde de control | `#8A8377` sobre `#ECEAE4` | 3,1:1 | Cumple para controles |

### Tipografía

| Uso | Familia | Peso | Detalle |
|---|---|---|---|
| Títulos y marca | Bodoni Moda | 400 | Trazo óptico fijo en 22 para que no se afine de más |
| Números, precios y horas | Instrument Sans | 500 | Cifras de ancho fijo |
| Texto y botones | Instrument Sans | 400 a 600 | `1rem` |

Los números **no** usan Bodoni: su trazo es tan fino que de lejos un 42 se lee como 12. En el sistema, las tipografías se sirven desde el propio servidor.

### Pantallas

| | |
|---|---|
| ![Pedir de Almíbar](docs/pantallas/01-pedir.jpg)<br/>**Pedir.** Temporada, tamaño y cantidad | ![Retiro de Almíbar](docs/pantallas/02-retiro.jpg)<br/>**Retiro.** Horas con cupo y resumen |
| ![Mi pedido de Almíbar](docs/pantallas/03-mi-pedido.jpg)<br/>**Mi pedido.** Número y avance | ![Armado de Almíbar](docs/pantallas/04-armado.jpg)<br/>**Armado.** Lista del equipo y total por tamaño |
| ![Pantalla de Almíbar](docs/pantallas/05-pantalla.jpg)<br/>**Pantalla.** Números listos y código QR | ![Tableta de Almíbar](docs/pantallas/tableta.jpg)<br/>**Tableta.** Conserva las dos columnas |

### Movimiento

| Qué se mueve | Cuándo | Cómo |
|---|---|---|
| **Dulces** | Al abrir o cambiar de tamaño | Caen y se acomodan dentro del frasco en unos 3,5 s |
| **Color** | Al cambiar de temporada | Los dulces toman los colores de esa fecha |
| **Tapa y etiqueta** | Al terminar de caer | La tapa baja y la etiqueta dice cuántas piezas hay |
| **Número listo** | En la pantalla del local | El número nuevo aparece destacado |

El frasco usa three.js y solo se dibuja mientras algo se mueve. Sin WebGL se muestra una imagen; con movimiento reducido aparece ya lleno.

### Agente de WhatsApp

| | |
|---|---|
| ![Almíbar en celular](docs/pantallas/celular-portada.jpg) | ![Agente de WhatsApp de Almíbar en celular](docs/pantallas/celular-whatsapp.jpg) |

- **Posición:** abajo a la derecha. No oscurece la página; el mismo botón abre y cierra.
- **Verde de WhatsApp** en el botón y la cabecera; colores de la marca en el resto.
- **Se presenta como asistente automático** y ofrece hablar con una persona.

### Cómo pasa el diseño al sistema

Se parte de `docs/prototipo/css/estilos.css`. Los colores quedan en variables; ninguno se escribe suelto:

```css
:root {
  --background: #ECEAE4;
  --foreground: #17130F;
  --card: #FAF9F6;
  --muted-foreground: #5E574F;
  --primary: #17130F;
  --primary-foreground: #FFFFFF;
  --accent: #6B1E2B;
  --success: #2F5D3A;
  --border: #CFCAC0;
  --input: #8A8377;
}
```

### Qué se mantiene y qué puede cambiar

**Se mantiene**

- Un objeto protagonista, mucho espacio y poco texto.
- Números grandes y firmes: se leen desde el otro lado del local.
- Sin cuentas regresivas ni «últimas unidades».

**Puede cambiar**

- Productos, precios, temporadas y colores de cada una.
- El frasco, si el negocio vende otra cosa: una caja de pan o una torta.
- Nombre y logotipo, cuando exista una marca real.

### Registro de cambios de diseño

| Fecha | Cambio | Motivo |
|---|---|---|
| 2026-12-25 | Se documenta el diseño del prototipo | Punto de partida |

## Arquitectura

```mermaid
flowchart LR
  subgraph Personas
    C["Cliente"]
    E["Equipo de armado"]
    G["Gerencia"]
    T["Pantalla del local"]
  end
  subgraph Servidor["Servidor · Docker Compose"]
    CAD["Caddy<br/>HTTPS"]
    API["FastAPI<br/>páginas y API"]
    DB[("PostgreSQL<br/>RLS y funciones")]
    N8["n8n<br/>avisos y tareas"]
    RES["Respaldo cifrado"]
  end
  subgraph Terceros
    META["WhatsApp Cloud API"]

  end
  C -->|pide y consulta| CAD
  E --> CAD
  G --> CAD
  T -->|solo números| CAD
  CAD --> API
  API -->|rol sin privilegios| DB
  N8 -->|token interno| API
  N8 --> META
  META -->|webhook con firma| CAD
  DB --> RES
```

### Cómo se conecta cada pieza

| De | A | Por dónde | Protección |
|---|---|---|---|
| Navegador | FastAPI | HTTPS por Caddy | Sesión en cookie `HttpOnly`, token CSRF y límite por IP |
| FastAPI | PostgreSQL | Rol sin privilegios de dueño | RLS: cada transacción fija su `negocio_id` |
| n8n | FastAPI | API interna | Token propio, red privada y solo dos operaciones: leer y confirmar avisos |
| n8n | WhatsApp | API oficial de Meta | Credenciales guardadas en n8n |
| WhatsApp | FastAPI | Webhook | Firma HMAC verificada antes de leer |
| PostgreSQL | Almacenamiento externo | Copia diaria | Cifrada; 30 días |

**n8n nunca toca la base de datos.** Si se cae, el sistema sigue atendiendo y los avisos quedan en espera.

### Qué automatiza n8n

| Flujo | Qué hace |
|---|---|
| **Aviso de pedido listo** | Cada minuto toma los avisos pendientes, envía el mensaje y confirma |
| **Resumen del día** | Al cierre, envía a gerencia pedidos, fundas y horas llenas |
| **Copia para contabilidad** | Pasa las ventas del día a la hoja de cálculo del negocio |

### Flujo principal

```mermaid
sequenceDiagram
  actor C as Cliente
  actor E as Equipo
  participant F as FastAPI
  participant B as PostgreSQL
  participant N as n8n
  C->>F: funda, cantidad, hora, nombre y celular
  F->>B: crear_pedido()
  Note over B: bloquea la franja y suma lo reservado
  alt Hay cupo
    B-->>C: número de pedido
    E->>F: marca «Armando» y luego «Listo»
    F->>B: avanzar_pedido()
    B->>B: deja un aviso pendiente
    N->>F: pide los avisos pendientes
    N-->>C: WhatsApp «tu pedido está listo»
    N->>F: confirma el envío
  else No hay cupo
    B-->>C: cuántas fundas quedan en esa hora
  end
```

## Tecnologías

| Necesidad | Herramienta | Por qué |
|---|---|---|
| Servidor y API | Python + FastAPI | Validación con tipos, documentación automática y buen camino hacia análisis de datos |
| Pantallas | Jinja2 + HTMX | Reutiliza el HTML y CSS del prototipo; un solo servicio y menos memoria al desarrollar |
| Escena 3D | three.js | Ya está hecha en el prototipo |
| Base de datos | PostgreSQL 16 | Reglas y permisos por fila dentro de la base |
| Cambios de esquema | Alembic | Migraciones versionadas |
| Automatización | n8n | Los flujos se ven y se ajustan sin tocar el sistema |
| Despliegue | Docker Compose + Caddy | Lo mismo en local y en el servidor, con HTTPS automático |
| Pruebas | pytest, axe y OWASP ZAP | Reglas, accesibilidad y seguridad |

**Diferencia con Trufa, Brasa y los demás:** aquellos usan Next.js y Supabase. Aquí el servidor es propio, así que respaldos, actualizaciones y vigilancia quedan de nuestro lado.

**Licencia de n8n:** la edición gratuita permite crear y mantener automatizaciones para clientes y cobrar por ello, siempre que no se venda el acceso a n8n ni el cliente arme sus propios flujos allí. Hay que releer sus [preguntas frecuentes](https://docs.n8n.io/n8n-community-license/community-license/license-faq) antes de firmar.

## Módulos

| Módulo | Qué hace | Fase |
|---|---|---|
| Pedido web con hora de retiro | Cupo por franja y número del día | MVP |
| Armado | Lista, totales por tamaño y un botón por pedido | MVP |
| Pantalla del local | Números listos y QR | MVP |
| Catálogo y temporadas | Tamaños, precios, fechas y colores | MVP |
| Avisos por WhatsApp | Confirmación y pedido listo | MVP |
| Pedido por WhatsApp | Menú con las mismas reglas de cupo | Fase 2 |
| Pedidos de empresa | Más de 20 fundas, con un día de anticipación | Fase 2 |
| Reporte de temporada | Qué se vendió y qué horas se llenaron | Fase 2 |
| Pago en línea | Con un proveedor autorizado | Futuro |

## Roles

| Rol | Alcance |
|---|---|
| **Cliente** | Pide sin cuenta y ve su pedido con un enlace. |
| **Equipo** | Ve la lista y avanza pedidos. No cambia precios. |
| **Gerencia** | Catálogo, cupos, anulaciones, usuarios y reportes. |

## Modelo de datos

```mermaid
erDiagram
  negocios ||--o{ temporadas : define
  negocios ||--o{ productos : vende
  negocios ||--o{ franjas : abre
  franjas ||--o{ pedidos : recibe
  pedidos ||--|{ pedido_items : detalla
  productos ||--o{ pedido_items : aparece
  pedidos ||--o{ avisos : genera
  usuarios ||--o{ auditoria : deja
```

El detalle está en [Base de datos](docs/BASE-DE-DATOS.md).

### Estados de `pedidos`

```mermaid
stateDiagram-v2
  [*] --> recibido
  recibido --> armando
  armando --> listo : crea el aviso
  listo --> entregado
  entregado --> [*]
```

No se saltan pasos. Si dos personas tocan el mismo botón a la vez, solo avanza una vez.

## Seguridad y datos personales

**Acceso**
- Permisos en dos capas: FastAPI revisa el rol y PostgreSQL aplica RLS.
- Bloqueo de 15 minutos tras 3 intentos y dos pasos para el rol con más permisos.
- n8n no se publica en internet: se entra por túnel o VPN.

**Datos personales**
- Se guardan nombre y celular, solo para entregar el pedido. Se anonimizan a los 90 días.
- El celular del aviso no sirve para enviar promociones: eso lleva un permiso aparte, sin marcar por defecto.
- La pantalla del local muestra números, nunca nombres.

El detalle está en [Seguridad](docs/SEGURIDAD.md) y [Cumplimiento](docs/CUMPLIMIENTO.md). Es una guía técnica, no asesoría legal.

## Ambientes y costos

| Servicio | Al inicio | Con cliente |
|---|---|---|
| Servidor | Docker en la computadora | Servidor virtual pequeño, a cotizar |
| n8n | Edición gratuita, en el mismo equipo | Igual, en el mismo servidor |
| WhatsApp | Número de prueba de Meta | Meta cobra por mensaje; lo paga el cliente |
| Dominio | No hace falta | A nombre del cliente |
| Respaldo externo | Carpeta local | Almacenamiento aparte, a cotizar |

El costo que no se ve es el **mantenimiento del servidor**: debe estar en el precio mensual.

## Estructura prevista

```text
app/
  main.py                 Arranque y seguridad
  rutas/                  Una por módulo
  servicios/              Llaman a las funciones SQL
  plantillas/             HTML con Jinja2
  estaticos/              CSS, JS y tipografías
migraciones/              Alembic
pruebas/                  pytest y SQL
n8n/flujos/               Flujos exportados, sin credenciales
Dockerfile · .dockerignore · compose.yaml · Caddyfile
docs/                     Esta documentación
```

## Plan de construcción

| Fase | Entrega | Se da por terminada cuando |
|---|---|---|
| S0 · Cimientos | Proyecto FastAPI, Docker Compose, migraciones y pruebas | `docs/sql/pruebas.sql` pasa en la integración continua |
| S1 · Acceso | Login, dos pasos para gerencia y roles | El equipo no cambia un precio ni por la API |
| S2 · Catálogo y cupos | Temporadas, tamaños, precios y franjas | Cambiar un precio no altera pedidos anteriores |
| S3 · Pedido web | Las pantallas del prototipo con datos reales | Treinta pedidos a la vez no pasan del cupo |
| S4 · Armado y pantalla | Lista del equipo y números del local | Dos toques seguidos avanzan un solo paso |
| S5 · Avisos con n8n | Mensajes de confirmado y listo | Si n8n se cae, los avisos esperan y salen una sola vez |
| S6 · Cierre | OWASP ZAP, accesibilidad, respaldo y manuales | Restaurar un respaldo funciona |
| **Antes de producción** 🔒 | [Lista obligatoria de seguridad](docs/ANTES-DE-PRODUCCION.md) | Todas las casillas están marcadas, con fecha |

**Este plan no ha empezado.** Se activa cuando Anthony apruebe las [decisiones](docs/DECISIONES.md). Hasta entonces solo se usan datos ficticios.

**Fuera de la versión 1:** pago en línea, facturación electrónica, entrega a domicilio y aplicación móvil nativa.

## Ver el prototipo

```bash
python -m http.server 8000 -d docs/prototipo
```

Abre `http://localhost:8000`. El manual de uso está en [Prototipo](docs/PROTOTIPO.md).

---

Proyecto de Anthony L.
