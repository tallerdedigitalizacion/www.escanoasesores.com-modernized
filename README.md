# Escaño Asesores Modernized

Versión estática en Next.js App Router de la web de Escaño Asesores, creada a partir de `/original` como fuente de contenido, imágenes, enlaces y datos de contacto.

## Desarrollo

```bash
npm install
npm run dev
```

La web queda disponible en `http://localhost:3000`.

## Build estático

```bash
npm run build
```

Next.js está configurado con `output: "export"`, por lo que el build genera la carpeta `out/`.

Para publicar en GitHub Pages desde un repositorio de proyecto:

```bash
NEXT_PUBLIC_BASE_PATH=/www.escanoasesores.com-modernized npm run build
```

## Publicación en GitHub Pages

Este repo usa salida estática. Una forma simple de publicar es subir el contenido de `out/` a la rama `gh-pages`:

```bash
git subtree push --prefix out origin gh-pages
```

Si GitHub Pages no está activado todavía, en el repo de GitHub selecciona:

- Source: `Deploy from a branch`
- Branch: `gh-pages`
- Folder: `/ (root)`

## Notas

- No requiere backend, CMS ni WordPress.
- Los assets usados por la web están en `public/assets`.
- Los elementos visuales de cookies, mapa y boton flotante de WhatsApp se conservan.
- La demo incluye una marca visible indicando que los formularios no están habilitados.
