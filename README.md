# Blanca's Bachelorette · 27–30 mayo 2027

Web estática (HTML + CSS + JS), lista para GitHub Pages.

## Archivos
- `index.html` – estructura y pestañas (Home, Housing, Activities, Travel, Games)
- `styles.css` – diseño
- `app.js` – lógica (pestañas, calendario, cuenta atrás, modo edición)
- `data.js` – **todo el contenido** (alojamientos, actividades, vuelos, juegos, merch)
- `assets/` – fotos usadas en la web (copias de `images/` con nombres simples)

## Cómo añadir opciones y precios
1. Abre la web añadiendo `?edit` al final de la dirección (`.../blanca-bachelorette/?edit`) y pulsa **✎ Edit** (abajo del todo). Sin `?edit` el botón no aparece.
2. Añade, edita, borra o marca como elegido (★) lo que quieras.
3. Pulsa **Download data.js** y sube ese archivo a GitHub sustituyendo el anterior.
   Hasta que no lo subas, los cambios solo se ven en tu navegador.

Para poner foto a un alojamiento o camiseta: pega la URL de la foto, o mete la imagen en `assets/` y escribe `assets/nombre.jpg`.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube todos estos archivos.
2. Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
3. En un minuto la web estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
