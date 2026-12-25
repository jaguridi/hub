# Hub · jaguridi.cl

Inventario de mis experimentos con IA: juegos, sitios y aplicaciones. Cada ficha
muestra lo último que hice, su historial y con qué modelo. Es una página estática,
sin dependencias ni compilación.

Cada experimento es un disco de memoria con doce sectores, uno por mes, y tres pistas:
Claude afuera, GPT al medio y Gemini adentro. Al girar el bloque (arrastrando, con la rueda,
con ← → o con los botones) cambia el mes que queda al frente, y al lado se lee qué hice en él. Al elegir un disco, sale del bloque y se convierte en la
esfera de su ficha.

La segunda colección, «Investigación», usa el mismo instrumento con mis publicaciones: cada sector es un
año y cada pista dice cómo salió (revista o congreso, preprint, informe o capítulo). Casi todos los papers tienen una
pieza corta para descubrir su hallazgo sin leerlo.

**En producción:** https://hub.jaguridi.cl

## Estructura

```
index.html        la página
experimentos.js   los datos: es lo único que hay que editar para actualizar
investigacion.js  los datos de mis publicaciones
papers/           una pieza por paper: <id>.html (generada) y <id>.js; textos.js, kit.js y kit.css son comunes
inventario.js     arma la lista, los filtros y las fichas; mueve los discos
discos.js         dibuja los discos con WebGL2 (sin WebGL, la lista y las fichas siguen completas)
estilo.css
capturas/         cómo se ve cada sitio, <id>.webp de 960 × 600
portada.jpg       imagen que sale al compartir el enlace, 1200 × 630
favicon.svg
CNAME             hub.jaguridi.cl (dominio de GitHub Pages)
.nojekyll
```

## Actualizar una ficha

En `experimentos.js`, busca la ficha y agrega el movimiento nuevo **arriba** en `historial`:

```js
["2027-01-15", "Qué hice, en una o dos frases.", "Claude Opus 5.6"],
```

El primero de la lista es «lo último». Si no sabes el modelo, pon `null` y la ficha dirá
que no hay registro. Después:

1. En `meses`, agrega la letra de la familia: `C` Claude, `O` GPT, `G` Gemini, `x` sin registro.
2. Cambia `actualizado` al principio del archivo. La escala muestra los doce meses que terminan ahí,
   o en el movimiento más nuevo si es posterior.

`estado` puede ser `linea`, `restringido`, `local`, `terminado` o `caido`. Solo las fichas con
`url` tienen botón y aparecen en «Se pueden visitar». Cada ficha tiene enlace directo:
`hub.jaguridi.cl/#voidcaster`.

Para mostrar cómo se ve un proyecto, guarda `capturas/<id>.webp` y agrega `captura: true` a su
ficha. Antes de subirla, revisa que no muestre nombres ni datos privados: por eso FitFamily no tiene.

**El repo y la página son públicos.** No anotes aquí nombres de familiares, datos de
terceros ni trabajos sin publicar.

## Agregar un paper

1. Copia una ficha en `investigacion.js`. Sin el campo `pieza`, la ficha no ofrece probarla.
2. Escribe sus textos en `papers/textos.js` y su mecánica en `papers/<id>.js`.
3. Corre `node papers/generar.js`, que escribe las páginas. Hay que repetirlo cada vez que cambien los textos.

Enlaces directos: `hub.jaguridi.cl/#investigacion` y `hub.jaguridi.cl/papers/<id>.html`.

## De dónde salen las fechas y los modelos

- Claude Code: `~/.claude/projects/**/*.jsonl`, campo `model` de cada respuesta.
- Codex: `~/.codex/sessions/**/*.jsonl` (los antiguos en `.zst`), eventos `turn_context`.
  La tabla `threads` de `state_5.sqlite` solo guarda el último modelo de cada hilo.
- Antigravity: `~/.gemini/antigravity/conversations/`.
- Commits de cada repo, línea `Co-Authored-By`.

## Despliegue (GitHub Pages + Cloudflare DNS)

Mismo patrón que `dobleclick.jaguridi.cl`.

1. **Repo:** crear un repo público (p. ej. `jaguridi/hub`) y subir estos archivos a `main`.
   ```bash
   git init
   git add .
   git commit -m "Hub inicial"
   git branch -M main
   git remote add origin https://github.com/jaguridi/hub.git
   git push -u origin main
   ```
2. **Pages:** Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
   En *Custom domain* poner `hub.jaguridi.cl` y marcar *Enforce HTTPS*.
   (El archivo `CNAME` ya deja fijado el dominio.)
3. **DNS (Cloudflare):** en el panel DNS de `jaguridi.cl`, agregar un registro
   **CNAME**: nombre `hub` → destino `jaguridi.github.io`. Déjalo en **DNS only**
   (nube gris) hasta que GitHub emita el certificado TLS; después puedes activar el
   proxy (nube naranja) si lo deseas.
4. Esperar la propagación de DNS y la emisión del certificado TLS de GitHub.

> El dominio raíz `jaguridi.cl` ya apunta a la página académica; aquí solo se agrega el
> subdominio `hub`, sin tocar lo existente.

## Desarrollo local

Basta con abrir `index.html` con doble clic, o servirlo:

```bash
python -m http.server 8000   # luego abrir http://localhost:8000
```
