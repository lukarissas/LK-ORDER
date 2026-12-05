# LK ORDER v1.3.0 Local

Node 22. Ejecuta `npm install`, `npm run dev`, `npm test` y `npm run build`.

La demo tiene catálogos independientes para Restaurante, Nightlife, Food Court,
Hospitality y Express. El pedido incluye carrito, notas, estaciones, seguimiento
de estado y pagos simulados. La operación avanzada incluye mapa de ubicaciones,
stock, descuentos, directorio de personal y división de cuenta.

## Food Court

En **Restaurantes**, agrega o desactiva locales. **Agregar producto** abre el
catálogo con el local seleccionado. Los seis restaurantes de ejemplo traen
productos de prueba. El QR conserva la zona o mesa. Enviar un carrito con
productos de varios locales crea un pedido por local con un lote compartido.
Pedidos, estaciones y Caja se pueden filtrar por restaurante. Los locales
desactivados desaparecen del menú y sus pedidos previos siguen disponibles.

El catálogo y los pedidos viven en el almacenamiento del navegador. Puedes
probar el flujo alternando entre el menú QR y la operación en el mismo
navegador y origen. Distintos dispositivos necesitan sincronización remota
para compartir catálogo, disponibilidad y pedidos. Los roles son informativos
y los pagos se simulan.
