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
- Supabase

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

## Base de datos

La aplicación utiliza Supabase como base de datos PostgreSQL
y servicio de almacenamiento de imágenes.

### Configuración

1. Crear un proyecto en Supabase.
2. Ejecutar supabase/schema.sql.
3. Ejecutar supabase/seed.sql.
4. Subir las imágenes de public/img al bucket products.
5. Copiar .env.example como .env.local.
6. Configurar las variables de entorno.

| Variable                      | Descripción               |
| ----------------------------- | ------------------------- |
| VITE_SUPABASE_URL             | URL del proyecto Supabase |
| VITE_SUPABASE_PUBLISHABLE_KEY | Clave publicable          |

La tabla products almacena los identificadores, nombres,
precios e imágenes de los productos.

Los servicios encapsulan las consultas a Supabase.

React Router utiliza loaders para recuperar los productos
antes de renderizar las páginas.

Las imágenes se almacenan en Supabase Storage.

Los tests utilizan mocks para evitar depender de la base
de datos real.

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

## Alta de productos

La aplicación permite añadir nuevos productos al catálogo
mediante un formulario accesible.

El formulario valida:

- Nombre obligatorio.
- Precio numérico superior a cero.
- Imagen obligatoria.
- Formatos JPG, PNG y WebP.
- Tamaño máximo de 5 MB.

React Router utiliza una action para procesar el formulario.

Las imágenes se suben a Supabase Storage y los datos
del producto se almacenan en PostgreSQL.

Tras guardar correctamente, la aplicación redirige al menú.

La configuración académica permite inserciones anónimas.
En producción estas operaciones deberían restringirse
a administradores autenticados.

## Propina personalizada

Además de los porcentajes predefinidos del 10 %, 20 %
y 50 %, la aplicación permite introducir una propina
personalizada entre 0 y 100 %, incluyendo decimales.

El campo dispone de validación accesible y no aplica
porcentajes inválidos al cálculo del pedido.

La propina se conserva en localStorage y se restablece
al vaciar o pagar el pedido.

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
| v0.10.0 | Supabase integration      |
| v0.11.0 | Product creation          |
| v0.12.0 | Custom tip percentage     |
| v1.0.0  | Stable release            |

## Estado final del proyecto

Versión estable: v1.0.0.

### Requisitos obligatorios

- Catálogo de productos.
- Gestión de pedidos.
- Control de cantidades.
- Eliminación de productos.
- Cálculo de subtotal, propina y total.
- Vaciado del pedido.
- Confirmación de pago.
- Persistencia en localStorage.
- Diseño responsive.
- Accesibilidad.
- Tests unitarios y de integración.
- Documentación de componentes con Storybook.

### Mejoras implementadas

- M01: Context API.
- M02: React Router.
- M03: Integración con Supabase.
- M04: Alta de productos con subida de imágenes.
- M05: Propina personalizada.

### Mejoras no implementadas

- M06: Playwright y axe.
- M07: TypeDoc.
- M08: GitHub Actions.
- M09: GitHub Pages.

## Autoría

**Sara Pérez García-Jove**

Proyecto académico de Desarrollo de Interfaces.  
2.º de Desarrollo de Aplicaciones Multiplataforma.
