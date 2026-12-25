# Prototipo de Almíbar

![Portada de Almíbar](portada.jpg)

> Prototipo de demostración. La marca, las personas, los precios y las cifras son ficticios, y nada se guarda en un servidor.

## Cómo abrirlo

No necesita instalación. Desde la raíz del repositorio:

```bash
python -m http.server 8000 -d docs/prototipo
```

Luego abre `http://localhost:8000`. También funciona con la extensión Live Server de VS Code.

## Manual de uso

- **Hacer un pedido:** elige temporada, tamaño y cantidad, y pulsa «Elegir hora».
- **Retiro:** las horas llenas no se pueden elegir. Con más de 20 fundas solo aparecen horas de mañana.
- **Mi pedido:** muestra el número y el avance.
- **Armado:** cada pedido tiene un botón con el siguiente paso.
- **Pantalla:** el número aparece al marcar «Listo».
- **WhatsApp:** botón verde abajo a la derecha. Toma pedidos en la demostración y responde a palabras clave.
- **Movimiento reducido:** si el equipo tiene activada esa opción, no hay animaciones.

Al recargar la página, todo vuelve a los datos de ejemplo.

## Manual técnico

HTML, CSS y JavaScript sin framework. Las tipografías se cargan desde Google Fonts y three.js r128 desde cdnjs.

```text
docs/prototipo/
  index.html               Estructura de la página
  css/estilos.css          Estilos, por secciones
  js/agente-whatsapp.js    Menú y conversación de demostración
  js/app.js                Lógica, datos de ejemplo y configuración del agente
  js/frasco.js            Escena en 3D
  img/                     Imágenes
```

El agente se configura en `js/app.js`, en `agenteWA({ … })`. Para abrir el chat de un número real, agrega `tel` con código de país y sin `+`: `tel: '593XXXXXXXXX'`.

## Imágenes

`img/frasco.webp` es una captura del propio frasco 3D y `img/qr.png` lleva a este repositorio. No hay fotos de terceros.
