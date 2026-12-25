# Cumplimiento y datos personales de Almíbar

> **Guía técnica, no asesoría legal.** Un abogado ecuatoriano especializado en datos personales debe revisarla antes de usar datos reales o firmar un contrato.

Vuelve al [README](../README.md). Normativa de datos personales revisada el 2026-12-25: LOPDP, su reglamento y las resoluciones 2026 de la Superintendencia de Protección de Datos Personales (SPDP).

## Primero: qué contrata el cliente

Todavía no hay cliente ni alcance definido. Las obligaciones dependen de lo que se venda, así que **las secciones siguientes aplican completas solo al nivel 3**.

| Nivel | Qué incluye | ¿Anthony trata datos? | Qué se firma |
|---|---|---|---|
| **1. Página web** | Sitio informativo y botón que abre el WhatsApp de la confitería | No, si no hay formularios que guarden ni analítica | Contrato de desarrollo y entrega (Parte 1 del borrador) |
| **2. Web y agente** | Lo anterior y un agente que responde mensajes | **Depende de dónde funcione**, ver abajo | Parte 1 y, si los mensajes pasan por cuentas o servidores de Anthony o conserva acceso, también la Parte 2 |
| **3. Sistema con panel** | Usuarios, pedidos, cupos y administración | **Sí**, como encargado | Contrato completo y revisión legal a fondo |

### El agente: cuándo Anthony queda fuera de los datos

«Solo conectar» no basta por sí mismo: si el número y el mensaje de una persona pasan por un servidor de Anthony, lo prudente es asumir que hay tratamiento de datos aunque no se guarden (el abogado lo confirma). Para reducirlo al mínimo:

- [ ] La cuenta de Meta, el número, el alojamiento y el dominio están **a nombre de la confitería**, y los paga la confitería.
- [ ] Las conversaciones no se guardan fuera de WhatsApp, y los registros técnicos no llevan teléfonos ni textos.
- [ ] Los pedidos llegan directo al WhatsApp de la confitería.
- [ ] Al entregar, Anthony retira sus accesos y se firma un acta. Si da mantenimiento, el acceso es temporal y queda registrado.
- [ ] Sin modelo de IA. Si se agrega, se hace antes una evaluación de impacto.

Si se cumple todo, Anthony actúa como desarrollador. Si conserva acceso o aloja el agente, es encargado y necesita al menos la Parte 2. **Opción más simple:** la aplicación WhatsApp Business de la confitería, con mensaje de bienvenida y respuestas rápidas, sin ningún servidor.

Pasar de nivel obliga a revisar esta tabla **antes** de activar lo nuevo.

## 1. Quién responde por los datos

| Papel | Quién | Qué implica |
|---|---|---|
| Responsable | La confitería | Decide para qué usa los datos, informa a las personas y obtiene su consentimiento |
| Encargado | La empresa de Anthony | Trata los datos solo según las instrucciones escritas de la confitería |
| Subencargados | Los proveedores de la tabla de abajo | Deben constar en el contrato |

Ser encargado **no libera de obligaciones**: la ley prevé sanciones propias para el encargado. Y si la empresa usara los datos para fines propios, pasaría a ser responsable.

Base: artículos 34 y 47 de la [LOPDP](https://procuraduria.utpl.edu.ec/sitios/documentos/NormativasPublicas/Ley%20de%20Org%C3%A1nica%20de%20Protecci%C3%B3n%20de%20Datos.pdf) y 40 a 47 del [reglamento](https://www.gob.ec/regulaciones/reglamento-general-ley-organica-proteccion-datos-personales-0).

## 2. Qué se guarda y qué no

**Personas:** clientes y personal del negocio.

| Dato | ¿Se guarda? | Motivo |
|---|---|---|
| Nombre y celular del cliente | Sí, 90 días | Entregar el pedido y avisar que está listo |
| Detalle del pedido | Sí | Venta. Sin nombre después de 90 días |
| Nombre y correo del equipo | Sí | Acceso y auditoría |
| Cédula o RUC | No en la versión 1 | Solo haría falta para facturar |
| Alergias | No | Es dato de salud. Los ingredientes se muestran en el producto |

Un dato que no está en esta tabla no se pide.

## 3. ¿Es tratamiento a gran escala?

**Hay que calcularlo.** En temporada se puede pasar de 1.000 personas en 12 meses. Guardar los datos 90 días y anonimizar baja el puntaje.

La [Resolución SPDP-SPD-2026-0005-R](https://www.spdp.gob.ec/wp-content/uploads/2026/08/Resolucion0005.pdf) suma seis variables. Con **6 puntos o más**, exige evaluación de impacto previa, delegado de protección de datos, registro ampliado y auditoría cada 12 meses. No encontramos una excepción por tamaño de empresa.

| Variable | Menos puntos | Más puntos |
|---|---|---|
| Personas en 12 meses | Hasta 1.000: 1 | 1.001 a 10.000: 2 · hasta 100.000: 3 · más: 4 |
| Tipos de datos por persona | Hasta 10: 0,5 | 11 a 30: 1 · 31 a 100: 2 · más: 3 |
| Categoría | Básicos: 0,5 | Una especial: 2 · varias, o grupos vulnerables: 3 |
| Frecuencia | Puntual: 0,5 | Periódica: 1 · continua: 2 |
| Permanencia | Ocasional: 0,5 | Menos de 3 años: 1 · 3 años o más: 2 |
| Alcance | Local: 1 | Nacional: 2 · transfronterizo: 3 |

- **Califican directamente, sin sumar:** salud, biometría, geolocalización, crédito, videovigilancia de espacios públicos y datos sistemáticos de menores.
- La norma tiene una contradicción: el artículo 11 dice que hasta 1.000 personas con datos básicos no llega al umbral, pero la fórmula puede dar más. Ante la duda, se hace una consulta a la SPDP.
- **Se calcula con cada cliente antes de firmar** y se guarda el resultado.

## 4. Informar y pedir permiso

- Aviso de privacidad visible antes de pedir datos: quién los usa, para qué, cuánto tiempo y cómo reclamar.
- Un consentimiento por finalidad y sin marcar por defecto. Tomar un pedido no autoriza a enviar promociones.
- Se guarda fecha, finalidad, versión del texto y canal.
- **BAJA** detiene los avisos y queda registrada.
- Menores de 15 años: consiente su representante. De 15 a 17, pueden consentir con información sencilla.
- Una frase del contrato no basta para probar el consentimiento: el sistema debe poder mostrar el registro.

## 5. Derechos de las personas

Pueden pedir acceso, corrección, eliminación, oposición y una copia de sus datos.

1. La solicitud llega a la confitería; si llega a Anthony, se la pasa el mismo día.
2. Se verifica la identidad sin pedir más datos de los necesarios.
3. Se responde en 5 días como meta interna. El artículo 62 fija 10 días para contestar el requerimiento.
4. Eliminar significa anonimizar: quedan montos y fechas sin datos de la persona.

## 6. Cuánto tiempo se guarda

| Dato | Plazo propuesto |
|---|---|
| Nombre y celular de un pedido | 90 días; luego se anonimiza |
| Permiso para promociones | Hasta la baja, más la constancia |
| IP para limitar abusos | 7 días |
| IP en la auditoría | 90 días |
| Respaldos | 30 días |

Los documentos contables siguen los plazos tributarios, fuera de este sistema.

## 7. Proveedores y contenido

| Proveedor | Para qué | Qué recibe | Estado |
|---|---|---|---|
| Proveedor del servidor | Alojar todo el sistema | Todos los del sistema | Por elegir |
| Meta (WhatsApp) | Mensajes | Celular y contenido del chat | Previsto |
| Almacenamiento externo | Respaldos | Copia cifrada | Por elegir |

- n8n no es un proveedor externo: funciona en el mismo servidor.
- Los proveedores suelen operar fuera del Ecuador. La SPDP indicó en 2026 que un encargado en el extranjero **no** es una transferencia internacional, siempre que haya un encargo válido y no use los datos para fines propios. Es una opinión no vinculante. [Oficio 0300](https://www.spdp.gob.ec/docs/consultas-absueltas/2026-2/oficio-n-spdp-ird-2026-0300-o/)
- Antes de activar uno: revisar su acuerdo de datos, la región donde aloja y guardar una copia.
- Sin reseñas inventadas, urgencia falsa ni promesas sin respaldo.

## 8. Antes de la primera venta

**Empresa**
- [ ] Constituir la S.A.S. o definir con el abogado y el contador cómo se factura mientras tanto. Hasta que exista, quien firma es Anthony como persona natural y puede responder con su patrimonio.
- [ ] Consultar si la empresa necesita **delegado de protección de datos** propio. La Resolución SPDP-SPD-2025-0028-R incluye a quienes se dedican a tecnologías de la información, con mención al desarrollo o despliegue de IA. [Resumen](https://msconsultores.com.ec/sentinel/empresas-obligadas-dpd/)
- [ ] Registro de actividades de tratamiento de la empresa.
- [ ] Protocolo de incidentes probado una vez.

**Cliente**
- [ ] Puntaje de gran escala calculado y guardado.
- [ ] Contrato y anexo de datos firmados ([borrador](legal/CONTRATO-BORRADOR.md)).
- [ ] Evaluación de impacto, si corresponde, **antes** de cargar datos.
- [ ] Aviso de privacidad y consentimientos aprobados por la confitería.
- [ ] Cuenta de Meta Business a nombre de la confitería.
- [ ] Pruebas de [Seguridad](SEGURIDAD.md) completas.

**Multas previstas para empresas privadas:** 0,1 % a 0,7 % del volumen de negocio por faltas leves y 0,7 % a 1 % por graves (artículos 71 y 72). No notificar una vulneración es falta grave.

## Fuentes

- [LOPDP](https://procuraduria.utpl.edu.ec/sitios/documentos/NormativasPublicas/Ley%20de%20Org%C3%A1nica%20de%20Protecci%C3%B3n%20de%20Datos.pdf) · [Reglamento](https://www.gob.ec/regulaciones/reglamento-general-ley-organica-proteccion-datos-personales-0)
- [Norma de gran escala, 0005-R](https://www.spdp.gob.ec/wp-content/uploads/2026/08/Resolucion0005.pdf)
- [Encargados en el extranjero, oficio 0300](https://www.spdp.gob.ec/docs/consultas-absueltas/2026-2/oficio-n-spdp-ird-2026-0300-o/)
- [Resumen de resoluciones 2026](https://tempolegal.com/resoluciones-spdp-2026-que-hacer-empresa/) y [actividades con delegado obligatorio](https://msconsultores.com.ec/sentinel/empresas-obligadas-dpd/): fuentes privadas, confirmar con el texto oficial
