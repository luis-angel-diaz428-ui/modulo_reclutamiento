# Portal CRC Transporte y Logística S.A.S.

Sitio estático (HTML + Tailwind CDN + JS vanilla).

```
crc-reclutamiento-web/
├── index.html              Landing page
├── pages/
│   ├── dashboard.html      Panel principal
│   └── reclutamiento.html  CRUD de vacantes y candidatos
├── css/styles.css          Estilos propios (iconos Material Symbols)
├── js/
│   ├── tailwind-config.js  Tema de Tailwind (colores, tipografías)
│   └── reclutamiento.js    Lógica del CRUD
└── assets/img/logo-crc.png Logo
```

Abrir `index.html` en el navegador (requiere internet por Tailwind CDN y Google Fonts).

Flujo: index → dashboard ⇄ reclutamiento (el ícono de salida vuelve a index).
