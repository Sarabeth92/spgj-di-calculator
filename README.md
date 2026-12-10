# Calculator

Aplicación web de gestión de pedidos y cálculo de propinas desarrollada con React, TypeScript y Tailwind CSS.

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

Clonar el repositorio:

```bash
git clone https://github.com/Sarabeth92/spgj-di-calculator.git
cd spgj-di-calculator
```

Instalar las dependencias:

```bash
npm ci
```

## Ejecución

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:5173

## Funcionalidades

- Catálogo de 12 productos.
- Incorporación de productos al pedido.
- Agrupación de productos repetidos.
- Control de cantidades entre 1 y 10 unidades.
- Eliminación de productos.
- Contador de unidades del pedido.
- Selección de propinas del 10 %, 20 % y 50 %.
- Cálculo automático del subtotal, la propina y el total.
- Vaciado del pedido.
- Confirmación accesible del pago.
- Persistencia del pedido y la propina mediante localStorage.
- Validación de los datos almacenados.
- Diseño responsive.
- Navegación mediante teclado.

## Estructura del proyecto

```text
src/
├── assets/
├── components/
│   ├── Header/
│   ├── MenuItem/
│   ├── OrderItem/
│   ├── OrderContents/
│   ├── OrderTotals/
│   └── TipPercentageForm/
├── constants/
├── data/
├── hooks/
├── types/
├── utils/
├── App.tsx
├── App.test.tsx
├── App.stories.tsx
├── index.css
├── main.tsx
└── setupTests.ts
```

## Arquitectura

La aplicación está organizada en componentes reutilizables.

El hook personalizado `useOrder` centraliza el estado del pedido,
las operaciones sobre los productos, la selección de propina,
los cálculos derivados y la persistencia.

Context API permite compartir el estado del pedido mediante:

- `OrderContext`: define el contexto compartido.
- `OrderProvider`: proporciona el estado y las operaciones.
- `useOrderContext`: permite consumir el contexto.

Los componentes Menu y OrderPanel consumen el contexto,
mientras que los componentes visuales reciben datos y funciones
mediante props.

App se encarga exclusivamente de componer la interfaz.

Los importes se calculan a partir del estado existente, evitando
almacenar información redundante.

## Persistencia

El pedido y la propina se almacenan en localStorage mediante
la clave `calculator-order`.

Los datos se recuperan al iniciar la aplicación y se sincronizan
automáticamente mediante useEffect.

Si los datos almacenados son inválidos, se recupera un pedido vacío.

## Accesibilidad

- Elementos HTML semánticos.
- Navegación mediante teclado.
- Indicadores de foco visibles.
- Nombres accesibles en los botones.
- Regiones dinámicas mediante aria-live.
- Selección de propina mediante aria-pressed.
- Controles deshabilitados cuando no están disponibles.
- Revisión de componentes mediante Storybook Accessibility.

## Pruebas

Ejecutar los tests en modo interactivo:

```bash
npm run test
```

Ejecutar todos los tests:

```bash
npm run test:run
```

El proyecto incluye pruebas de componentes, del hook personalizado,
de integración y de persistencia.

## Storybook

Iniciar Storybook:

```bash
npm run storybook
```

Disponible en:

http://localhost:6006

Generar la versión estática:

```bash
npm run build-storybook
```

## Calidad del código

```bash
npm run format
npm run lint
npm run format:check
npm run test:run
npm run build
npm run build-storybook
```

## Compilación

```bash
npm run build
```

Previsualizar la compilación:

```bash
npm run preview
```

## Navegación

La aplicación utiliza React Router para gestionar la navegación
entre páginas sin recargar el navegador.

| Ruta            | Descripción                         |
| --------------- | ----------------------------------- |
| `/`             | Calculadora y catálogo de productos |
| `/products/:id` | Detalle de un producto              |
| `*`             | Página no encontrada                |

RootLayout proporciona una cabecera compartida mediante Outlet.

OrderProvider mantiene el estado del pedido durante la navegación.

RouteError gestiona los errores de navegación y carga.

## Versiones

| Versión | Descripción               |
| ------- | ------------------------- |
| v0.1.0  | Initial project setup     |
| v0.2.0  | Starter material          |
| v0.3.0  | Components                |
| v0.4.0  | State management          |
| v0.5.0  | Custom order hook         |
| v0.6.0  | Order persistence         |
| v0.7.0  | Quality and accessibility |
| v0.8.0  | Context API               |
| v0.9.0  | React Router              |

## Autoría

**Sara Pérez García-Jove**

Proyecto académico de Desarrollo de Interfaces.  
2.º de Desarrollo de Aplicaciones Multiplataforma.
