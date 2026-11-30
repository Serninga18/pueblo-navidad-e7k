# Tu pueblo de adviento

## Qué hay en la carpeta

| Archivo / carpeta | Qué es |
|---|---|
| `index.html` | La web. No hace falta tocarla. |
| `contenido.js` | **Lo único que tienes que editar**: títulos, textos, fotos, audios y vales de cada día. |
| `fotos/` | Aquí van las fotos (`dia01.jpg`, `dia02.jpg`…). |
| `audios/` | Notas de voz y canciones (`.mp3` o `.m4a`). |
| `videos/` | Vídeos cortos (`.mp4`, mejor de menos de 25 MB). |

Consejo: reduce las fotos a unos 1200 px de ancho para que carguen rápido. Por ejemplo con squoosh.app.

## Subirlo a GitHub Pages

1. Crea una cuenta en github.com, si no tienes.
2. Arriba a la derecha pulsa **+ → New repository**. Ponle un nombre poco obvio, por ejemplo `pueblo-navidad-xk7`, márcalo como **Public** y pulsa **Create repository**.
3. En el repositorio, pulsa **uploading an existing file** y arrastra todo el contenido de esta carpeta (`index.html`, `contenido.js` y las carpetas). Luego pulsa **Commit changes**.
4. Ve a **Settings → Pages**. En "Branch" elige `main` y `/ (root)`, y pulsa **Save**.
5. Espera 1 o 2 minutos. Tu enlace será `https://TUUSUARIO.github.io/pueblo-navidad-xk7/`.

Para cambiar contenido más adelante, abre el archivo en GitHub, pulsa el lápiz ✏️, edítalo y haz **Commit changes**. Para añadir fotos usa **Add file → Upload files** dentro de la carpeta `fotos`. Los cambios tardan en aparecer como 1 minuto.

## Probarlo tú sin estropearle nada

- `TUENLACE/?prueba=navidad2026&dia=10` simula que hoy es 10 de diciembre.
- `TUENLACE/?prueba=navidad2026&reset=1` borra lo que hayas abierto en tu móvil.

Cambia `clavePrueba` en `contenido.js` por algo que ella no vaya a adivinar.

## Cómo funciona

- Las ventanas se encienden a las 00:00 de cada día de diciembre.
- La fecha se toma del servidor de GitHub, así que cambiar la fecha del móvil no sirve para hacer trampa.
- Si un día no entra, las ventanas que se haya saltado siguen encendidas hasta que las abra.
- Lo que abre y los vales que canjea se guardan en su navegador. Si abre la web en otro móvil, allí aparecerá todo como sin abrir, pero solo podrá abrir lo que ya toque por fecha.
- Ojo: el repositorio es público. Quien encuentre el repositorio puede ver las fotos y textos. Para que no lo encuentre por casualidad, usa un nombre poco obvio y no lo compartas.
