# Calculator

Aplicación web de gestión de pedidos y cálculo de propinas para un restaurante, desarrollada como práctica de Desarrollo de Interfaces de 2.º DAM.

## Tecnologías

- React
- TypeScript
- Vite
- Tailwind CSS
- ESLint
- Prettier
- Vitest
- React Testing Library
- Storybook

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Comandos disponibles

| Comando                   | Descripción                              |
| ------------------------- | ---------------------------------------- |
| `npm install`             | Instala las dependencias del proyecto.   |
| `npm run dev`             | Inicia el servidor de desarrollo.        |
| `npm run build`           | Compila la aplicación para producción.   |
| `npm run preview`         | Previsualiza la aplicación compilada.    |
| `npm run lint`            | Comprueba el código mediante ESLint.     |
| `npm run format`          | Formatea el código mediante Prettier.    |
| `npm run format:check`    | Comprueba el formato del código.         |
| `npm run test`            | Ejecuta Vitest en modo interactivo.      |
| `npm run test:run`        | Ejecuta todas las pruebas una sola vez.  |
| `npm run storybook`       | Inicia Storybook.                        |
| `npm run build-storybook` | Genera la versión estática de Storybook. |

## Estructura del proyecto

```text
di-calculator/
├── .storybook/
├── .vscode/
├── public/
│   └── img/
├── src/
│   ├── data/
│   │   └── db.ts
│   ├── App.stories.tsx
│   ├── App.test.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── setupTests.ts
├── package.json
├── vite.config.ts
└── README.md
```

## Control de versiones

El desarrollo se organiza mediante ramas de funcionalidad, commits descriptivos, etiquetas y releases.

## Estado del proyecto

- [x] Configuración inicial del entorno.
- [x] Incorporación del material de partida.
- [x] Configuración de Vitest y Testing Library.
- [x] Configuración de Storybook.
- [ ] Desarrollo de componentes.
- [ ] Gestión del estado.
- [ ] Props y eventos.
- [ ] Hook personalizado.
- [ ] Persistencia de datos.
- [ ] Diseño responsive.
- [ ] Validación de requisitos obligatorios.
- [ ] Mejoras adicionales.
- [ ] Despliegue final.
