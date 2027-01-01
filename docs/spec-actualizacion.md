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
- **Carga y error:** mientras llegan, lo dice y muestra la forma de la página (etapa 7). Si fallan o tardan más de 10 segundos, avisa y ofrece reintentar sin recargar la página.
- **Sin resultados:** una categoría vacía, un juego que no existe y un carrito vacío lo dicen y ofrecen volver a Inicio.
- **Carrito:** se conserva al recargar y se comparte entre pestañas. Guarda solo juego y cantidad; nombre, precio y stock salen siempre del catálogo. Lo que ya no existe no se muestra, y la cantidad nunca supera el stock.
- **Compra:** mientras se envía, el botón queda bloqueado. Si falla, avisa y conserva el carrito y los datos. Una orden que falló no se envía sola más tarde.

El diseño general no cambia en esta etapa.

## Etapa 3: diseño
Identidad propia, portada, catálogo con buscador y filtros, y ficha completa.

- **Identidad:** la máquina arcade del logo, con su palanca y sus botones. Rojo del logo, crema de tablero y verde petróleo de pantalla. Saira en títulos y textos: formas algo cuadradas, cercanas a los videojuegos, pero sobria. Reemplaza a Righteous y Yantramanav, las del proyecto original.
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

- **Juegos:** 65, cada uno con las plataformas en las que salió, género y año. Precios, en dólares, y stock son de ejemplo; uno queda sin stock a propósito.
- **Plataformas:** PC, PS5, PS4, Xbox Series X|S, Xbox One, Switch 2 y Switch. El menú las agrupa en PC, PlayStation, Xbox y Nintendo; el filtro permite elegir la marca o una consola.
- **Géneros:** un filtro más, junto a los de plataforma, precio y orden.
- **Descripciones:** propias, cortas y en el tono del sitio.
- **Portadas:** todas de 600 x 900, en WebP y en dos tamaños, servidas desde el sitio.
- **Direcciones:** las fichas llevan el nombre del juego, como `/detalle/elden-ring`.
- **Otros juegos:** en la ficha aparecen primero los del mismo género.
- **Firebase:** el catálogo nuevo va en una colección propia, `catalogo`. La colección `juegos` no se modifica, porque la usa la versión 1.0.
- **Respaldo:** si Firebase no responde en 6 segundos o el catálogo está vacío, se usa la copia local. El aviso de error aparece solo si tampoco se puede leer la copia.

### Minijuego: ¿Qué juego hoy?
Un juego de 8 bits dentro de una máquina arcade. Un mago hace siete u once preguntas y al final recomienda un juego de la tienda. Es opcional.

- **Inicio:** un banner fijo en el que el mago invita a jugar, con el botón "Empezar a jugar". Reemplaza a la portada de la etapa 3.
- **Máquina:** tiene su propia página, `/jugar`.
- **Cómo se juega:** se ve desde arriba. El personaje camina hasta la baldosa de una respuesta y levanta la espada para elegirla. Si no está sobre una baldosa, el mago explica qué hacer.
- **Controles:** la palanca se arrastra hacia cualquier lado, con mouse o con el dedo; el botón rojo, "Aceptar", levanta la espada y solo se habilita sobre una baldosa. Con teclado, flechas o WASD y Enter o espacio. También se puede tocar una respuesta: el personaje va solo y la elige. Los otros dos botones vuelven una pregunta y reinician.
- **Guía:** una línea arriba de los controles explica las formas de jugar: palanca y "Aceptar", o tocar la respuesta. En computadora suma el teclado, y en el resultado explica cómo ver las otras sugerencias.
- **Modos:** se elige al empezar. El corto tiene siete preguntas; el largo, esas mismas y cuatro más. Desde el resultado corto se puede seguir con las cuatro, sin repetir nada. "Volver" en la primera pregunta permite cambiar de modo.
- **Preguntas:** consola, con quién, qué se busca, dificultad, tiempo, mundo y presupuesto. En Nintendo, la primera tiene un segundo paso para elegir el modelo.
- **Preguntas del largo:** qué te tira más, qué otro mundo te gusta, nuevo o clásico, y qué preferís evitar. Las tres últimas tienen una respuesta neutral. No se ofrece lo que ya se eligió antes.
- **Familias:** la primera de esas cuatro agrupa los 15 géneros en Vivir aventuras, Subir de nivel, Pensar y armar, y Medir reflejos. Están en el código, no en el catálogo; un test avisa si un género queda sin familia.
- **Escenarios:** bosque, pueblo, cueva, montaña nevada, desierto, playa y castillo. El largo suma biblioteca, cueva de cristales, ruinas y pantano, y el modo se elige en un jardín. El final es en la torre del mago, con un cofre.
- **Dibujos:** personajes, escenarios e íconos propios, hechos con píxeles en el código. No hay imágenes externas.
- **Qué puede salir:** juegos con stock, para esa consola y para esa forma de jugar. En PlayStation y Xbox el resultado dice para qué modelos está; Switch 2 incluye los juegos de Switch, y también lo aclara.
- **Etiquetas:** cada juego tiene una afinidad de 0 a 3 con cada opción: 0 es lo contrario de lo pedido y 3, justo eso. También con cada forma de jugar, porque hay juegos que se pueden jugar solo pero están pensados para un grupo. Duración, consolas y modos se revisaron con fuentes públicas; tono y dificultad son un criterio editorial apoyado en reseñas.
- **Modos por consola:** si una consola no tiene un modo, queda anotado en el juego. Por ejemplo, Terraria no se comparte en el sillón en PC.
- **Cálculo:** van antes los que entran en el presupuesto y, entre ellos, los que cumplen lo que se busca. Después gana el que suma más afinidad; lo opuesto a un gusto resta más de lo que suma un acierto. En un empate va el juego más específico. Si ninguno entra en el presupuesto, el resultado lo avisa.
- **Cálculo del largo:** las cuatro respuestas suman o restan puntos sobre lo anterior. Los que fallan por completo en más de un gusto van después de los demás.
- **Evaluación del largo:** en una simulación, el juego en el que piensa la persona sale primero el 66 % de las veces, contra el 44 % del corto. En una comparación a ciegas de 20 partidas donde los modos diferían, dos revisores prefirieron el largo en 15 y en 14. Veían las once respuestas, así que tenían un sesgo a su favor.
- **Evaluación:** tres revisores compararon a ciegas el cálculo anterior y el nuevo. En la ronda final, con partidas que no se usaron para ajustarlo, prefirieron el nuevo en 82 de 96 juicios.
- **Límite conocido:** no hay un buen candidato para una historia realista, online y en Switch. En ese caso prioriza la historia.
- **Resultado:** el recomendado y otros dos, cada uno con los motivos que cumple de verdad. El largo dice además si las cuatro últimas respuestas cambiaron el recomendado. Se pasa de uno a otro con la palanca.
- **Dirección:** las respuestas quedan en el link, como `/jugar?respuestas=playstation-solo-accion-desafio-semanas-fantasia-hasta40`. El link completo muestra el resultado directo, y el botón atrás del navegador vuelve una pregunta. El largo agrega `modo=largo`; un link sin modo, como los anteriores, es del corto.
- **Accesibilidad:** las respuestas son botones reales. Con movimiento reducido no hay transiciones y el personaje llega al instante.
- **Datos:** no usa servicios externos ni guarda nada de quien juega.

### Mapa de juegos
Al terminar el modo largo, debajo de la máquina, un mapa muestra todos los juegos de la tienda agrupados por género. Toma la idea de [Sky of Sound](https://skyofsound.com/).

- **Cuándo aparece:** solo en el largo y después de abrir el cofre. El resultado tiene un botón que lleva hasta él.
- **Estrellas:** una por juego. Cada género tiene su nombre, y las cuatro familias, su color. Las líneas finas unen juegos del mismo género; la cercanía entre géneros no significa nada.
- **Brillo:** sale del mismo orden que usa el recomendador. Cuanto más arriba está un juego, más brilla.
- **Estrella hueca:** ese juego no se puede jugar así, porque no está en la consola, no tiene esa forma de jugar o no hay stock. La ficha dice cuál es el motivo.
- **Constelación:** los tres recomendados van numerados y unidos por una línea dorada. El nombre sale de lo que se busca y la dificultad: son 12.
- **Encendido:** el cielo arranca apagado y suma una respuesta por vez, en unos 3 segundos y medio. Empieza cuando el mapa se ve. "Saltar", tocar una estrella o elegir una etiqueta lo terminan en el momento, y no vuelve a arrancar. Con movimiento reducido aparece ya encendido.
- **Etiquetas:** un selector enciende los juegos con una de las 14 etiquetas, o todos por igual. Las etiquetas de la ficha hacen lo mismo.
- **Ficha:** portada, género, año, precio, qué tiene de lo que se busca, etiquetas y el botón para ver el juego.
- **Tamaños:** dos disposiciones, una ancha desde 768 px y otra alta para celular. Entre estrellas hay siempre 24 px o más.
- **Teclado:** el cielo es una sola parada de tabulación. Con las flechas se pasa a la estrella más cercana hacia ese lado, y Enter la elige.
- **Género nuevo:** si el catálogo suma un género que el mapa no conoce, sus juegos van a "Otros".
- **Si falla:** el mapa se carga aparte. Si no llega, lo dice y la recomendación queda igual.
- **Afuera:** zoom, arrastre, buscador y sonido, porque los 65 juegos entran en pantalla. También los juegos parecidos: casi un tercio de los pares no tenía sentido.

| Archivo | Qué resuelve |
|---|---|
| `datos/mapa.js` | Lugar de cada estrella, zonas, etiquetas, nombres y motivos. Funciones puras |
| `componentes/Mapa.jsx` | Qué se ve y qué juego está elegido |
| `componentes/Cielo.jsx`, `PanelMapa.jsx` | Las estrellas y la ficha |
| `utiles/useEncendido.js` | El encendido, paso a paso |

### Código del minijuego
Usa Canvas y un motor propio, sin framework de juegos. Phaser, Excalibur o Kaplay suman entre 69 y 408 KB comprimidos para física, niveles y cámaras que acá no se usan, y las respuestas dejarían de ser botones de la página. Si el juego sumara enemigos, colisiones o niveles, convendría revisar esta decisión.

| Archivo de `src/juego` | Qué resuelve |
|---|---|
| `heroe.js` | Movimiento, límites, baldosa pisada y pose. Funciones puras |
| `partida.js` | Reglas y fases. No conoce la página ni el dibujo |
| `actores.js` | Pinta al héroe, al mago, el cofre y las transiciones |
| `escenas.js`, `dibujos.js`, `pintor.js` | Escenarios, dibujos en texto y su paso a píxeles |
| `motor.js` | Une todo con la página: mide, repite cada cuadro y pinta |

### Pruebas
- `npm test`: reglas del juego, dibujos, recomendador y mapa. Sobre las 6.480 partidas cortas y una muestra fija de 7.862 largas controla que el primero cumpla lo que se busca, que casi nunca falle en más de un gusto y que ningún juego acapare las recomendaciones. En el mapa, que ninguna estrella se encime con otra ni tape un nombre, y que con las flechas se llegue a todas.
- `npm run test:e2e`: una partida corta que sigue en la larga, el botón "Aceptar", los links compartidos, el mapa y la carga con el catálogo demorado, en computadora y celular. Usa la copia local del catálogo, no Firebase.
- GitHub Actions corre lint, pruebas y compilación en cada cambio de `master` y en cada pull request.

## Etapa 5: carrito y compra
Cantidades, validación clara y una sola orden por compra. La orden no guarda datos personales.

- **Cantidades:** se cambian en el carrito, entre 1 y el stock. Al llegar al tope lo dice. Si el stock bajó desde la última visita, la cantidad se ajusta y se avisa.
- **Quitar y vaciar:** actúan en el momento y ofrecen deshacer, sin preguntar antes.
- **Validación:** cada dato muestra su error debajo, al salir del campo o al enviar, y se corrige mientras se escribe. Al enviar con errores, el foco va al primero.
- **Datos personales:** nombre, apellido y email se usan solo en la pantalla. No se guardan ni se envían, y el formulario lo aclara.
- **Una sola orden:** el número de orden se genera antes de enviar y se conserva hasta que la compra termina. Reintentar escribe la misma orden, no otra.
- **Demora:** si no hay respuesta en 15 segundos, avisa y permite reintentar con el carrito y los datos intactos.
- **Confirmación:** una pantalla propia con el número de orden y el detalle. Reemplaza a sweetalert y a los avisos del navegador.

## Etapa 6: cierre
Las dos versiones publicadas con un switch, pruebas, README y publicación.

- **Switch:** "Versión 1.0 | 2.0" en todas las páginas de las dos versiones. Lleva a la misma página en la otra; si no existe, a Inicio.
- **1.0:** en `/v1/`, con el código de 2022 sin tocar. Al compilarla cambian dos cosas: la dirección base, para que funcione dentro de `/v1/`, y la compra.
- **Compra de la 1.0:** muestra el mismo mensaje, pero no guarda la orden. La original guardaba nombre, apellido y email.
- **Datos de la 1.0:** sigue leyendo la colección `juegos`, que no se modifica.
- **Catálogo en Firebase:** se carga con un comando que por defecto solo muestra lo que va a escribir. No borra nada ni toca otras colecciones.
- **Publicación:** GitHub Actions publica solo si pasan el lint, los tests y las pruebas de navegador.
- **Al compartir:** ícono propio, y título, descripción e imagen para redes.

## Etapa 7: carga
Mientras llega el catálogo, cada pantalla muestra su forma en lugar de un cartel solo.

- **Dónde:** Inicio, catálogo, ficha, carrito, resumen de la compra, resultado del minijuego y mapa.
- **Forma:** usa las mismas clases que el contenido real, así ocupa casi el mismo lugar y la página no salta al llegar los datos.
- **Aspecto:** bloques lisos y, en cada portada, un dibujo del minijuego en los tonos de la página.
- **Movimiento:** los dibujos laten por turno y se detienen antes de los 5 segundos. Con movimiento reducido quedan quietos.
- **Texto:** "Cargando..." siempre visible, y un solo aviso para lectores de pantalla.
- **Lo que no depende del catálogo funciona enseguida:** buscar, jugar, completar los datos de la compra y ver el carrito vacío. El filtro de género espera, porque sus opciones salen del catálogo.
