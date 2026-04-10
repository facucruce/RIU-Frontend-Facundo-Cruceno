## Prueba tecnica frontend

Aplicacion SPA desarrollada con Angular 20 para la gestion de un listado de superheroes.

## Funcionalidades

- CRUD de heroes (crear, leer, actualizar y borrar)
- Busqueda con filtrado
- Almacenamiento en LocalStorage
- Directiva para transformacion automatica a mayusculas
- Dialogo de confirmacion para eliminacion
- Tabla con paginacion

## Instalacion y ejecucion

- Instalacion:
  npm install
- Ejecucion:
  npm start

## Pruebas y cobertura

Para ejecutar los tests unitarios y generar el reporte de cobertura:

- npm run test:coverage

## Docker

- Construir la imagen:
  docker build -t heroes-app .
- Ejecutar el contenedor:
  docker run -d -p 8080:80 --name heroes-container heroes-app
