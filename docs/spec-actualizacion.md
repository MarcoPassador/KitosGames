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

- **Identidad:** la máquina arcade del logo, con su palanca y sus botones. Rojo del logo, crema de tablero y verde petróleo de pantalla. Righteous en títulos y Yantramanav en textos, las dos del proyecto original.
- **Logo:** el mismo dibujo, redibujado como vector para que se vea nítido.
- **Portada:** una máquina con marquesina, pantalla y tablero. La pantalla muestra un juego del catálogo, la palanca pasa al anterior o al siguiente y los botones llevan a cada plataforma. Nada cambia solo.
- **Tarjeta:** portada, nombre, plataforma, precio y "Agregar", que suma una unidad. La portada y el nombre llevan a la ficha.
- **Buscador y filtros:** nombre, sin importar tildes ni mayúsculas, plataforma, precio y orden. Quedan en la dirección, así se pueden compartir y se conservan al volver. Sin resultados, lo dice y ofrece limpiarlos.
- **Todos los juegos:** suma la dirección `/juegos`.
- **Ficha:** portada, plataforma, precio, descripción, stock, cantidad y otros juegos.
- **Agregar al carrito:** el botón pasa a "Ver en el carrito" y el contador se actualiza, sin ventana que interrumpa.
- **Carrito y compra:** toman el nuevo estilo; su funcionamiento se trabaja en la etapa 5.
- Cada página tiene su título y abre desde arriba.

## Etapa 4: catálogo
Más juegos, varias plataformas por juego, descripciones y portadas parejas y livianas.

- **Juegos:** 16, cada uno con las plataformas en las que salió, género y año. Precios y stock son de ejemplo; uno queda sin stock a propósito.
- **Descripciones:** propias, cortas y en el tono del sitio.
- **Portadas:** todas de 600 x 900, en WebP y en dos tamaños, servidas desde el sitio.
- **Direcciones:** las fichas llevan el nombre del juego, como `/detalle/elden-ring`.
- **Otros juegos:** en la ficha aparecen primero los del mismo género.
- **Firebase:** el catálogo nuevo va en una colección propia, `catalogo`. La colección `juegos` no se modifica, porque la usa la versión 1.0.
- **Respaldo:** si Firebase no responde en 6 segundos o el catálogo está vacío, se usa la copia local. El aviso de error aparece solo si tampoco se puede leer la copia.

## Etapa 5: carrito y compra
Cantidades, validación clara y una sola orden por compra. La orden no guarda datos personales.

## Etapa 6: cierre
Las dos versiones publicadas con un switch, pruebas, README y publicación.
