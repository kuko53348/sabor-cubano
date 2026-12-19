# Sabor Cubano

Cocina cubana, receta a receta. Una app offline con 276 recetas cubanas,
fotos, ingredientes y pasos, para cocinar sin internet.

Repo: https://github.com/kuko53348/sabor-cubano

Hecha con [FletBox](https://github.com/kuko53348/flet-box): JavaScript
vanilla, sin build step que aprender y sin dependencias en tiempo de
ejecución.

## Qué incluye

- **Portada** con la mesa cubana, la bandera y una sola forma de entrar.
- **Inicio**: receta del día, categorías en estantes y recetas destacadas.
- **Recetas**: buscador por título o ingrediente, filtro por categoría y
  grilla de tarjetas.
- **Detalle de receta**: foto, ingredientes con checklist y pasos numerados,
  con botón para guardar en favoritas.
- **Favoritas**: lo guardado, persistido en el dispositivo.
- **Ajustes**: tema claro/oscuro, color de acento, fondo, pack de iconos, tema
  de la barra inferior, idioma (español por defecto), About con los repos.
- **Responsive**: en el teléfono, barra inferior con pestaña "Menú" y drawer;
  en escritorio, sidebar lateral. Sin AppBar.
- **Fondo doodle** en Inicio: textura de cocina cubana al 5% con blur, que
  cambia de tinta con el tema.

## Cómo correrla

```bash
npm install
npm run dev        # servidor local
```

Para generar el bundle estático (lo que se publica o se empaqueta):

```bash
npm run build      # escribe www/
```

Builds nativos con Capacitor (Android/iOS):

```bash
npm run android:init && npm run android:run
npm run ios:init && npm run ios:run
```

## Verificación

Cada cambio se prueba con las compuertas del proyecto:

```bash
npm run verify     # parseo + todas las compuertas en un solo informe
npm run check      # widgets/props/imports inventados
npm run ui         # tokens, escala, contraste, tap targets
```

## Estructura

```
src/
├── app.js                 # rutas y shell (Scaffold)
├── components/
│   ├── ui.js              # Page, RecipeCard, SectionHeader, useWide...
│   ├── DoodleBackground.js
│   └── layouts/           # DrawerMenu, BottomNav, Sidebar
├── core/                  # appInfo, i18n, uiPrefs
├── database/              # recipes, themes, backgrounds
├── data/recipes.js        # el recetario como datos
├── screens/               # Root, Home, Recipes, Recipe, Favorites, Preferences
└── assets/                # fotos de recetas, iconos, bandera, fondos
```

Las recetas y sus fotos vienen de la app original *Recetas Cubanas* (APK) y
viven dentro del proyecto: nada se descarga al abrirlas.

## Licencia

Uso personal del autor. Las recetas y fotos pertenecen a sus autores
originales.
