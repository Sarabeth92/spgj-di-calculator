export function Loading() {
  return (
    <div
      role="status"
      className="text-forest flex flex-col items-center justify-center gap-4 px-4 py-16"
    >
      <div
        aria-hidden="true"
        className="border-sand border-t-forest size-10 rounded-full border-4 motion-safe:animate-spin"
      />

      <p className="font-semibold">Cargando productos...</p>
    </div>
  );
}
