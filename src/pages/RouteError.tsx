import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';

export function RouteError() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status} - ${error.statusText}`
    : 'Se ha producido un error inesperado.';

  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 py-16 text-center">
      <h1 className="text-forest text-3xl">Error de navegación</h1>

      <p className="text-earth" role="alert">
        {message}
      </p>

      <Link
        to="/"
        className="bg-forest text-ivory hover:bg-bark focus-visible:outline-forest rounded-lg px-6 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Volver al menú
      </Link>
    </main>
  );
}
