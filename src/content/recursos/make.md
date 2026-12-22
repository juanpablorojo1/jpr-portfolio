# MAKE · 6 escenarios de Make para la oficina, a mano o con Claude

Palabra: **MAKE** · Juan Pablo Rojo · revisado el 22/12/2026.

Seis automatizaciones con Make gratis y las apps de Google, de menos a más. Cada una se puede armar de dos formas: a mano en Make, módulo por módulo, o pidiéndosela a Claude con el conector de Make, que crea el escenario en tu cuenta. Abajo tenés el pedido de cada una para copiar.

La presentación completa, con la interfaz de Make paso a paso y la ventana de Claude: [abrir la presentación](https://www.juanpablorojo.info/materiales/make-seis-escenarios.html). Se pasa con las flechas del teclado.

## Antes de empezar

- **Make gratis:** 1.000 créditos por mes, 2 escenarios prendidos a la vez y, como mínimo, 15 minutos entre una corrida y otra.
- **Créditos:** cada módulo que corre gasta 1; el Router y los filtros no gastan. Si el escenario arranca mirando si llegó algo (mails, filas nuevas) y no hay nada, no gasta. Si arranca con una búsqueda en una planilla, gasta 1 en cada corrida aunque no encuentre nada: cada 60 minutos son unos 720 por mes.
- **Conexiones:** en Make, Gmail, Google Drive y Google Sheets son conexiones separadas. Se crean una vez, en Make; Claude nunca ve tu contraseña.
- **Con Claude:** conectá Make en Claude (Conectores) y escribí el pedido. Claude lo deja apagado: abrilo en Make, revisá cada módulo, probalo con **Run once** y recién ahí prendelo.
- **Lo que tiene que existir antes:** las etiquetas de Gmail, las carpetas de Drive y las planillas con sus encabezados en la fila 1. Crealas vos antes: el escenario no las crea.

## 1. Las facturas que llegan por mail

Gmail (Watch emails) → Gmail (List email attachments and media) → Google Drive (Upload a File) → Google Sheets (Add a Row). Cada factura queda guardada en Drive y anotada en una planilla, con el link.

Antes: la etiqueta «Facturas» en Gmail, la carpeta «Facturas» en Drive y la planilla «Facturas 2026» con Fecha, Remitente, Archivo y Link.

```
Con el MCP de Make, creame el escenario «Facturas del mail a Drive»: cada factura que llega por mail, guardada en Drive y anotada en una planilla.
– Disparador: Gmail › Watch emails con Filter type «Gmail filter» y la búsqueda «label:Facturas has:attachment», solo desde ahora, hasta 10 por vuelta.
– Por cada archivo adjunto: subilo a mi carpeta de Drive «Facturas».
– Agregá una fila en la planilla «Facturas 2026», hoja «Hoja 1», columnas Fecha (la del mail), Remitente (el mail de quien lo manda), Archivo (el nombre del adjunto) y Link (el link de Drive).
– Que revise cada 60 minutos y dejalo apagado.
– Usá mis conexiones de Make: Gmail, Google Drive y Google Sheets van por separado.
– Si falta la etiqueta, la carpeta, la hoja o una conexión, preguntame o dejame el pedido de conexión; no inventes. Si no podés confirmar cómo se llaman la fecha y el remitente del mail, avisame para revisarlo en la primera prueba.
– Al final pasame el link, qué reviso antes de prenderlo y cuántos créditos gasta por mes.
```

## 2. Los pedidos internos, según la urgencia

Un Google Form → Google Sheets (Watch New Rows) → Router. Lo urgente le llega al responsable y a quien pidió en el mismo mail; el resto recibe una confirmación. Nadie recibe dos mails.

Antes: en el Form, «Recopilar direcciones de correo electrónico» activado (el mail queda en la columna B) y las preguntas Nombre, Pedido y Urgencia (Alta / Baja).

```
Con el MCP de Make, creame el escenario «Pedidos internos por urgencia»: los urgentes van al responsable y todos reciben respuesta.
– Disparador: Google Sheets › Watch New Rows, planilla «Pedidos internos (respuestas)», hoja «Respuestas de formulario 1», hasta 10 filas por vuelta. El mail de quien pidió está en la columna B.
– Router. Ruta «Urgente», filtro Urgencia igual a «Alta»: un mail a compras@miempresa.com y a quien pidió, asunto «Pedido urgente de» + Nombre, con el Pedido.
– Ruta «Resto», de respaldo (fallback; si no podés marcarla así, con el filtro Urgencia distinto de «Alta»): mail a quien pidió, asunto «Recibimos tu pedido» y texto «Hola [Nombre], recibimos tu pedido: [Pedido]. Lo vemos en orden de llegada.»
– Cada 60 minutos. Usá mis conexiones de Make: la de Google para Sheets y la de Gmail, que es aparte.
– Dejalo apagado. Si no encontrás la planilla o una conexión, preguntame; no inventes.
– Al final: el link, qué revisar y cuántos créditos gasta por mes.
```

## 3. Avisar antes del vencimiento

Todos los días a las 8: Google Sheets (Search Rows) → Gmail (Send an email) → Google Sheets (Update a Row). Un mail por cada cosa que vence en 3 días, y la fila queda marcada para no avisar dos veces. Lo que vence el lunes avisa el viernes.

Antes: la columna Vence como texto (Formato › Número › Texto sin formato) **antes** de escribir las fechas, siempre como 05/01/2027.

```
Con el MCP de Make, creame el escenario «Aviso de vencimientos»: un mail por vencimiento, 3 días antes.
– Que corra todos los días a las 8, hora de Argentina.
– Google Sheets › Search Rows en la planilla «Vencimientos», hoja «Hoja 1». Columnas: Concepto, Monto, Vence (texto DD/MM/AAAA), Estado y Avisado.
– Filtro: Vence = hoy + 3 días, Estado distinto de «Pagado» y Avisado distinto de «Sí».
– Gmail › Send an email por cada fila a administracion@miempresa.com, asunto «Vence el (Vence): (Concepto)», con Concepto, Monto y Vence en el cuerpo.
– Google Sheets › Update a Row: «Sí» en Avisado.
– Usá mis conexiones de Make (Google para Sheets, Gmail para el mail) y dejalo apagado.
– Si falta algo, preguntame; no inventes.
– Al final pasame el link, qué revisar y cuántos créditos va a gastar.
```

## 4. Un documento armado solo

Google Sheets (Search Rows) → Google Docs (Create a Document from a Template) → Google Drive (Download a File, en PDF) → Gmail (Send an email) → Google Sheets (Update a Row). Completás la fila, ponés «Sí» en Enviar y al cliente le llega el PDF.

Antes: una plantilla de Docs con marcas entre llaves dobles, como {{cliente}}, {{monto}} y {{fecha}}; la carpeta «Presupuestos» en Drive; y en la hoja, las columnas Enviar y Documento.

```
Con el MCP de Make, creame el escenario «Presupuesto desde plantilla».
Objetivo: que cada presupuesto aprobado le llegue al cliente en PDF.
– Cada 60 minutos, buscá en la planilla «Presupuestos», hoja «Aprobados», las filas con «Sí» en Enviar.
– Por cada una, copiá mi Doc «Presupuesto - plantilla» en la carpeta «Presupuestos» con el nombre «Presupuesto [Cliente]», cambiando {{cliente}}, {{monto}} y {{fecha}} por las columnas Cliente, Monto y Fecha.
– Bajalo en PDF y mandalo adjunto al Email de la fila: asunto «Tu presupuesto», texto «Hola [Cliente], te mando el presupuesto.», archivo «Presupuesto [Cliente].pdf».
– Después poné «Enviado» en Enviar y el link del Doc en Documento.
Usá mis conexiones de Make: Google (Sheets y Docs), Google Drive y Gmail. Dejalo apagado.
Si falta algo, preguntame; no inventes. Al final pasame el link, qué revisar y cuántos créditos gasta.
```

## 5. El resumen del lunes

Los lunes a las 9: Google Sheets (Search Rows) → un filtro con la semana pasada → Tools (Text aggregator) → Gmail (Send an email). Un solo mail con una línea por venta; si no hubo ventas, no sale. Son 3 créditos por semana, aunque sean 12 ventas.

```
Con el MCP de Make, creame el escenario «Resumen semanal de ventas»: un solo mail con las ventas de la semana pasada.
– Cuándo: los lunes a las 9, hora de Argentina.
– Datos: planilla «Ventas», hoja «Hoja 1», columnas Fecha (se ve como 08/12/2026), Cliente y Monto.
– Pasos: Google Sheets Search Rows; un filtro que deje solo las filas de lunes a domingo de la semana pasada; Text aggregator, una línea por fila: Fecha · Cliente · Monto, separadas con la etiqueta br de HTML (el mail va en HTML).
– Mail: Gmail Send an email a mi-mail@gmail.com, asunto «Resumen semanal de ventas», una venta por renglón y al final «Total:» con cuántas ventas fueron. Si no hubo ventas, que no salga.
– Usá mis conexiones de Make: la de Google Sheets y la de Gmail, que es otra.
– Dejalo apagado. Si te falta un dato, preguntame; no lo inventes.
– Al final: el link, qué reviso antes de prenderlo y cuántos créditos gasta.
```

## 6. Los CVs, separados solos

Gmail (Watch emails) → Make AI Toolkit (Categorize text) → filtro «Es un CV» → Gmail (Update email labels) → Gmail (List email attachments and media) → Google Drive (Upload a File) → Google Sheets (Add a Row). La IA de Make lee el asunto y el texto del mail y decide si es un CV para una búsqueda abierta, uno espontáneo o no es un CV. Cuando publicás una búsqueda nueva, sumás una categoría con su descripción.

Antes: la etiqueta «CVs» en Gmail, la carpeta «CVs» en Drive y la planilla «Postulantes 2026». La IA entra en el plan gratis con «Make's AI Provider»: 1 crédito más los tokens, con un tope de 200.000 tokens de entrada por semana. La IA no lee el PDF, solo el mail.

```
Con el MCP de Make, creame el escenario «CVs a la planilla de postulantes»: separar los CVs que llegan a mi Gmail.
– Disparador: Gmail, Watch emails con «in:inbox has:attachment», desde ahora, hasta 10 por vuelta.
– Make AI Toolkit, Categorize text (modelo Small): leé asunto y texto del mail y elegí una sola categoría, con el motivo:
«Búsqueda ADM-01»: se postula a Administrativo/a contable o nombra ADM-01. «Búsqueda VEN-02»: se postula a Vendedor/a de salón o nombra VEN-02. «CV espontáneo»: manda su CV sin nombrar una búsqueda. «No es un CV»: facturas, presupuestos o cualquier otro adjunto.
– Filtro «Es un CV»: sigue solo si la categoría no es «No es un CV».
– Si es un CV: etiqueta «CVs», solo los archivos adjuntos (no las imágenes del cuerpo) a mi carpeta de Drive «CVs» y, por cada uno, una fila en «Postulantes 2026», hoja «Hoja 1»: Fecha, Mail, Asunto, Búsqueda, Motivo, Link al CV.
– Cada 60 minutos. Usá mis conexiones de Make: Gmail, Google Drive y Google Sheets van por separado; para la IA, Make's AI Provider. Dejalo apagado.
– Si falta algo, preguntame o dejame el pedido de conexión; no inventes. Al final: link, qué reviso y cuántos créditos gasta por mes.
```

## La letra chica

- Cambiá los nombres de planillas, carpetas, etiquetas y mails por los tuyos antes de pegar el pedido.
- Probá siempre con **Run once** y datos de prueba tuyos (tu propio mail como destinatario) antes de prenderlo.
- Make cobra por créditos y cambia sus reglas: revisá la página de precios antes de prender varios escenarios.
