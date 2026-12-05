# Pagos y Recargas IUSH + TechStore

Repositorio de **Dilan Garcia Torrenegra**
Materia: **Aplicación de Metodologías de Diseño de Software**

## 1. Vistas del Figma: Pagos y Recargas IUSH

Implementación en HTML, CSS y JavaScript de las vistas del diseño de Figma
"PAGOS Y RECARGAS IUSH" (portal de parqueadero de la IUSH).

Abre `vistas-figma/index.html` para ver las tres vistas:

| Vista en Figma | Archivo |
|---|---|
| Pagos y Recargas - Parqueadero IUSH (saldo bajo) | `vistas-figma/pagos-recargas.html` |
| Saldo Actualizado y Sincronizado - Pagos y Recargas (modal) | `vistas-figma/recarga-exitosa.html` |
| Main (saldo actualizado) | `vistas-figma/main.html` |

Los estilos compartidos están en `vistas-figma/css/estilos.css` y la interacción en `vistas-figma/js/vistas.js`.

**Funcionamiento:**
- Los montos sugeridos y el valor personalizado actualizan el subtotal y el total.
- Se valida el rango de $2.000 a $200.000 COP.
- El botón "Recargar ahora" lleva al modal con los datos de la recarga.
- "Entendido / Ir al Inicio" lleva a la vista Main.
- Diseño responsive (escritorio, tableta y celular).

## 2. Taller TechStore

Catálogo con carrito de compras y modo oscuro (`index.html`, `estilos.css`, `script.js`, `imagenes/`).

## Cómo ejecutarlo

Descarga o clona el repositorio y abre el `index.html` correspondiente en el navegador. No requiere instalar nada.
