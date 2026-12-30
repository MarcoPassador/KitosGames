# Spec: actualización de Kitos Games

## Objetivo
Mejorar la calidad de código y el diseño manteniendo las tecnologías: React, React Router y Firebase.

## Etapa 1: base
Vite en lugar de Create React App, que está discontinuado, y dependencias al día.

- **Rutas:** el sitio funciona dentro de `/KitosGames/`. Las direcciones se mantienen, y recargar o compartir cualquiera abre esa misma página.
- **Dirección desconocida:** lleva a Inicio.
- **Datos:** todo el acceso pasa por `src/datos`. La versión publicada usa Firebase. En desarrollo se usa una copia local y no hay conexión con la base; las órdenes se simulan.
- **Dependencias externas:** el ícono del carrito se sirve desde el sitio.
- **Limpieza:** sin archivos repetidos o sin uso.

El diseño no cambia en esta etapa.

## Etapa 2: código
Componentes ordenados, carrito que se conserva al recargar, y avisos de carga y de error.

- **Orden:** `paginas` tiene una pantalla por dirección, `componentes` las piezas compartidas y `contextos` los juegos y el carrito.
- **Juegos:** se piden una sola vez al entrar. Las categorías, las fichas y el carrito usan esa misma lista.
- **Carga y error:** mientras llegan, lo dice. Si fallan o tardan más de 10 segundos, avisa y ofrece reintentar sin recargar la página.
- **Sin resultados:** una categoría vacía, un juego que no existe y un carrito vacío lo dicen y ofrecen volver a Inicio.
- **Carrito:** se conserva al recargar y se comparte entre pestañas. Guarda solo juego y cantidad; nombre, precio y stock salen siempre del catálogo. Lo que ya no existe no se muestra, y la cantidad nunca supera el stock.
- **Compra:** mientras se envía, el botón queda bloqueado. Si falla, avisa y conserva el carrito y los datos. Una orden que falló no se envía sola más tarde.

El diseño general no cambia en esta etapa.

## Etapa 3: diseño
Identidad propia, portada, catálogo con buscador y filtros, y ficha completa.

## Etapa 4: catálogo
Más juegos, varias plataformas por juego, descripciones y portadas parejas y livianas.

- La colección actual de Firebase no se modifica, porque la usa la versión 1.0.

## Etapa 5: carrito y compra
Cantidades, validación clara y una sola orden por compra. La orden no guarda datos personales.

## Etapa 6: cierre
Las dos versiones publicadas con un switch, pruebas, README y publicación.
