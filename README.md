# LK ORDER v1.3.0 Local

Node 22: npm install; npm run dev; npm test; npm run build.

Incluye catálogo editable, QR, carrito, notas, estaciones, pagos simulados, división equitativa, solicitudes de mesero, reportes JSON, temas y cinco modalidades con motor común. Food Court identifica comercios pero no liquida ni separa pedidos; Nightlife identifica zona y ronda; Hospitality y Express adaptan ubicación. QR abre el menú pero los pedidos se guardan únicamente en el navegador que los crea. No hay autenticación, sincronización ni pagos reales. No apto para producción. GitHub Pages requiere habilitar Actions como fuente de publicación.

## Operación avanzada
Mapa de 20 ubicaciones, stock por producto, descuentos, directorio de personal y cálculo de división porcentual. Food Court crea pedidos separados por comercio con identificador de lote común. Roles informativos; no hay control de acceso. La división por producto muestra importes, no asignaciones individuales. No hay liquidación de comercios ni sincronización remota.

## Multi-Service Experience
Catálogos independientes por modalidad; seis comercios ficticios y 18 productos en Food Court, activación y filtros por comercio, pedidos separados por lote, métodos de entrega específicos y pantalla de recogida Express. Los catálogos anteriores permanecen en la clave local antigua; la nueva versión usa catálogos separados. Sin backend ni sincronización.
