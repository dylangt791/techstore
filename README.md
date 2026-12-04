# TechStore

Catálogo web de accesorios tecnológicos con carrito de compras y modo oscuro.
Proyecto académico de la materia **Aplicación de Metodologías de Diseño de Software**.

- **Estudiante:** Dilan Garcia Torrenegra
- **Materia:** Aplicación de Metodologías de Diseño de Software

## Funciones

1. **Catálogo responsive:** 3 columnas en escritorio, 2 en tableta y 1 en celular (CSS Grid y media queries).
2. **Carrito de compras:** agrega productos, muestra la cantidad, calcula el total con formato colombiano y permite vaciarlo.
3. **Modo oscuro:** alterna la clase `oscuro` en `body` y cambia el texto del botón.

## Tecnologías

HTML5 semántico, CSS3 (Flexbox, Grid, media queries) y JavaScript (DOM y eventos).

## Estructura

```
TechStore/
  index.html
  estilos.css
  script.js
  imagenes/
    audifonos.svg
    teclado.svg
    mouse.svg
  README.md
```

## Cómo ejecutarlo

1. Descarga o clona el repositorio.
2. Abre `index.html` en el navegador (o usa Live Server en VS Code).
3. No requiere instalar nada más.

## Notas

El carrito se guarda solo en memoria: al recargar la página se pierde. El proyecto no realiza pagos ni guarda pedidos reales.
