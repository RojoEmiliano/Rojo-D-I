# Rojo D-I

Sitio web y panel de administración de **Rojo Digitalización e Impresión**, una empresa de Mendoza, Argentina, que vende y repara impresoras, multifunciones, plotters y escáneres.

**[Ver la demo](https://rojo-d-i.vercel.app/)** · _Website and admin panel of a digitizing and printing company in Mendoza, Argentina._

![Catálogo de equipos Epson](docs/catalogo.png)

## Qué hace

**Sitio público**

- Catálogo de equipos Epson y Ricoh, con filtros.
- Ficha de cada producto, con fotos, características y folleto en PDF.
- Páginas de servicios, empresa y contacto.

**Panel de administración** (con inicio de sesión)

- Alta y edición de productos, con imágenes y folletos.
- Baja reversible: un producto oculto se puede restaurar.
- Búsqueda en las listas de precios de dos proveedores: una se lee de su sitio web y la otra de un PDF.

> La demo muestra sólo el sitio público, con los productos en archivos fijos. El panel no está incluido porque maneja precios de proveedores.

![Ficha de un producto](docs/producto.png)

## Tecnologías

| Parte         | Herramientas                                           |
| ------------- | ------------------------------------------------------ |
| Frontend      | React, Vite, React Router, Tailwind CSS, Bootstrap     |
| Backend       | Node.js, Express, JWT, bcrypt, Multer, Cheerio, PDF.js |
| Base de datos | PostgreSQL con Prisma, en Docker                       |

## Quién hizo qué

- **2023, en equipo:** el sitio original. [Emiliano Rojo](https://github.com/RojoEmiliano) hizo el catálogo de Ricoh, las páginas de producto, la portada y el formulario de contacto. El resto de los autores figura en el [historial de commits](https://github.com/RojoEmiliano/Rojo-D-I/commits/main).
- **2026, Emiliano Rojo:** la separación en cliente y servidor, la API, la base de datos, el inicio de sesión, el panel y la búsqueda en listas de precios.

## Cómo levantarlo

Hace falta Node.js 20 o superior y Docker.

```bash
npm install
npm run db:up
```

Creá `client/.env`:

```bash
VITE_API_URL=http://localhost:4000
```

Y `server/.env`:

| Variable                                | Para qué                                                                |
| --------------------------------------- | ----------------------------------------------------------------------- |
| `DATABASE_URL`                          | Conexión a PostgreSQL (los datos locales están en `docker-compose.yml`) |
| `CLIENT_ORIGIN`                         | Dirección del frontend: `http://localhost:5173`                         |
| `JWT_SECRET`                            | Texto largo al azar para firmar las sesiones                            |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`         | Usuario del panel                                                       |
| `NAJHA_URL`, `NAJHA_USER`, `NAJHA_PASS` | Opcional: sitio del proveedor                                           |
| `RICOH_LISTA_PDF_PATH`                  | Opcional: ruta del PDF con la lista de precios                          |
| `RICOH_MARGEN_PORCENTAJE`               | Opcional: margen para calcular el precio final                          |

Después:

```bash
npm run db:migrate
npm run db:seed
npm run prisma:seed-admin -w server
npm run dev
```

El sitio queda en `http://localhost:5173` y el panel en `http://localhost:5173/#/admin`.

Las pruebas del servidor se corren con `npm test -w server`.
