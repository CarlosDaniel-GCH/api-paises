# API Paises

Explora países de todo el mundo con esta aplicación web que utiliza la API REST Countries.

## Demo

Abre `index.html` en tu navegador para ver la aplicación.

## Características

- Listado de países con bandera, población, capital y región
- Buscador por nombre de país
- Filtro por región (Américas, África, Asia, Europa, Oceanía)
- Dark Mode (persistente entre páginas)
- Página de detalles por país

## Estructura del Proyecto

```
API Paises/
├── index.html          # Página principal
├── pais.html         # Página de detalles
├── js/
│   ├── app.js      # Lógica principal (fetch y renderizado)
│   ├── detalle.js  # Página de detalles
│   ├── dark-mode.js # Toggle dark mode
│   ├── select.js  # Filtro por región
│   └── formulario.js # Buscador
├── styles/
│   ├── main.css   # Estilos principales
│   ├── normalize.css
│   └── select.css
└── README.md
```

## Tecnologías

- HTML5
- CSS3 (CSS Variables para theming)
- JavaScript (Vanilla)
- [REST Countries API](https://restcountries.com/)

## API Utilizada

```javascript
https://restcountries.com/v3.1/all?fields=name,flags,population,capital,region
```

## Licencia

MIT