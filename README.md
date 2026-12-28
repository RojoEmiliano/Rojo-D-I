# Rojo D-I

Sitio web de **Rojo Digitalización e Impresión**, una empresa de Mendoza, Argentina, que vende y repara impresoras, multifunciones, plotters y escáneres. Hecho en React.

**[Ver la demo](https://rojo-d-i.vercel.app/)** · _Website of a digitizing and printing company in Mendoza, Argentina, built with React._

[![Catálogo de equipos Epson](docs/catalogo.png)](https://rojo-d-i.vercel.app/)

## Qué tiene

- **Catálogo** de equipos Epson y Ricoh, con filtros.
- **Ficha de cada producto**, con fotos, características y folleto en PDF.
- **Páginas** de inicio, servicios, empresa y contacto.
- **Formulario de contacto.**
- **Diseño adaptable** a celulares.

![Ficha de un producto](docs/producto.png)

## Tecnologías

React · JavaScript · Vite · React Router · Tailwind CSS · Bootstrap · Sass

## Quién hizo qué

Es un proyecto en equipo. [Emiliano Rojo](https://github.com/RojoEmiliano) hizo el catálogo de Ricoh, las páginas de producto, la portada, las páginas de servicios y de la empresa, y el formulario de contacto. El resto de los autores figura en el [historial de commits](https://github.com/RojoEmiliano/Rojo-D-I/commits/main).

## Cómo levantarlo

Hace falta Node.js 20 o superior.

```bash
npm install
```

Creá `client/.env` para que el sitio lea los productos de la demo:

```bash
VITE_API_URL=https://rojo-d-i.vercel.app
```

Y arrancalo:

```bash
npm run dev:client
```

Queda en `http://localhost:5173`.
