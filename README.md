# Kitos Games

Tienda de videojuegos de demostración. Nació en 2022 como proyecto final del curso de React de Coderhouse y en 2026 la rehíce manteniendo sus tecnologías.

**Sitio:** https://marcopassador.github.io/KitosGames/

![Portada de Kitos Games: el mago invita a jugar](public/compartir.jpg)

## Versiones
Las dos versiones están publicadas. El control "Versión 1.0 | 2.0", abajo a la izquierda, lleva a la misma página en la otra.

| | 1.0 (2022) | 2.0 (2026) |
|---|---|---|
| Dirección | [`/v1/`](https://marcopassador.github.io/KitosGames/v1/) | [`/`](https://marcopassador.github.io/KitosGames/) |
| Catálogo | 4 juegos y 3 plataformas | 65 juegos y 7 consolas |
| Buscador y filtros | Solo la plataforma | Nombre, plataforma, género, precio y orden, guardados en la dirección |
| Recomendador | No tiene | [Minijuego de 8 bits](https://marcopassador.github.io/KitosGames/jugar) con siete u once preguntas, y un mapa de los juegos al final del modo largo |
| Carrito | Se vacía al recargar | Se conserva, con cantidades y deshacer |
| Compra | Guardaba nombre, apellido y email en la base | La orden lleva solo juegos y total |
| Errores | Si la base falla, la página queda vacía | Avisa, reintenta o usa una copia del catálogo |
| Recargar una página interna | Daba error 404 | Abre la misma página |
| Imágenes de Inicio en escritorio | 2,5 MB | 0,3 MB |
| Herramientas | Create React App | Vite, tests e integración continua |

La 1.0 se compila desde su código de 2022 sin tocarlo, para que se vea la diferencia. Al compilar cambian dos cosas: sus direcciones funcionan dentro de `/v1/`, también al recargar, y su compra ya no guarda nada. Usa versiones actuales de sus dependencias.

## Tecnologías
React, React Router y Firebase, las del proyecto original. Se suman Vite, Vitest, Playwright y ESLint. El minijuego usa Canvas, sin framework.

## Cómo se hizo
Cada etapa se definió por escrito en la [especificación](docs/spec-actualizacion.md) y se revisó antes de pasar a la siguiente.

1. **Base.** Migración de Create React App, ya discontinuado, a Vite. El diseño no cambió. Las 107 vulnerabilidades de las dependencias pasaron a 0.
2. **Código.** Páginas, componentes y datos separados. Carrito que se conserva, y avisos de carga y de error.
3. **Diseño.** La identidad sale del logo original: una máquina arcade, con su palanca y sus botones.
4. **Catálogo.** Más juegos y consolas, con descripciones propias y portadas parejas en dos tamaños.
5. **Minijuego.** Empezó como un cuestionario y terminó en un juego: un mago pregunta y el personaje elige parándose en una casilla. Después se separó el motor en módulos y se sumaron los tests.
6. **Recomendaciones.** Cada juego pasó de tener etiquetas a tener un puntaje de afinidad. Se revisaron los resultados de distintas búsquedas y se corrigieron los que no tenían sentido.
7. **Carrito y compra.** Cantidades con tope de stock, errores debajo de cada campo y una sola orden por compra.
8. **Cierre.** La 1.0 publicada junto a la 2.0, y publicación automática.
9. **Modo largo y mapa.** Cuatro preguntas más y un mapa con todos los juegos por género. Antes de programarlo se probó con un prototipo, y de ahí salió qué dejar afuera.
10. **Carga.** Mientras llega el catálogo, cada pantalla muestra su forma. Se compararon cuatro estilos y se midió que la página no salte al llegar los datos.

### Decisiones
- **Motor propio para el minijuego:** se evaluaron Phaser, Excalibur y Kaplay. Suman entre 69 y 408 KB comprimidos para una sola pantalla con un personaje.
- **Un solo criterio en el mapa:** el brillo de cada estrella sale del mismo orden que usa el recomendador. El prototipo contaba coincidencias, y a veces otro juego sumaba más que el recomendado.
- **Mapa sin librerías:** son botones ubicados sobre un SVG, así funcionan con teclado y lector de pantalla. Se carga aparte, solo al terminar el modo largo.
- **El estado vive en la dirección:** los filtros y las respuestas del minijuego se pueden compartir, y "atrás" funciona como se espera.
- **El carrito guarda solo juego y cantidad:** nombre, precio y stock salen siempre del catálogo.
- **Número de orden antes de enviar:** si la compra falla y se reintenta, se escribe la misma orden y no se duplica.
- **Respaldo local:** si Firebase no responde en 6 segundos, el catálogo sale de una copia incluida en el sitio.
- **Desarrollo sin base:** `npm run dev` y las pruebas usan la copia local y nunca se conectan a Firebase.

### Controles
- Tests del motor, el recomendador, el mapa, el carrito, la orden y la validación, con Vitest.
- Partida y compra completas en un navegador real, en computadora y celular, con Playwright.
- Alineación y desbordes en anchos de 320 a 1920 px, y accesibilidad con axe.
- Uso completo con teclado, incluido el minijuego.

Cada cambio en `master` pasa por el lint, los tests y las pruebas de navegador. Si algo falla, no se publica.

## Uso
Requiere Node.js 26.

```bash
npm install
npm run dev         # desarrollo, en http://localhost:5173/KitosGames/ y /KitosGames/v1/
npm test            # tests
npm run test:e2e    # pruebas de navegador, con Chrome instalado
npm run build       # las dos versiones, en dist/
npm run preview     # sirve dist/
npm run catalogo    # muestra lo que se cargaría en Firebase, sin conectarse
```

La versión compilada lee el catálogo de Firebase.

## Estructura
- `src/paginas` y `src/componentes`: pantallas y piezas compartidas
- `src/contextos`: juegos y carrito
- `src/datos`: catálogo, acceso a Firebase, preguntas, recomendador, mapa, carrito y orden
- `src/juego`: motor, escenarios y personajes del minijuego
- `src/version`: control de versiones
- `e2e`: pruebas de navegador
- `v1/src`: código original de 2022
- `v1/ajustes`: lo que cambia al compilar la 1.0

## Créditos
Los precios, en dólares, y el stock son de ejemplo, y la tienda no vende nada. Las marcas y las portadas pertenecen a sus dueños. El mago, el personaje y los escenarios del minijuego son propios. Íconos de [Font Awesome Free](https://fontawesome.com/license/free). Tipografías [Saira](https://fonts.google.com/specimen/Saira) y [Jersey 15](https://fonts.google.com/specimen/Jersey+15), con licencia OFL.
