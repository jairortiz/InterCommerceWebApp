import type { FallbackProps } from "react-error-boundary";

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center" role="alert">
      <h1 className="mb-2 text-2xl font-bold">Algo salió mal</h1>
      <p className="mb-4 text-gray-500">
        {error instanceof Error ? error.message : "Error inesperado"}
      </p>
      <button
        type="button"
        onClick={resetErrorBoundary}
        className="rounded-lg bg-blue-600 px-6 py-2 text-white"
      >
        Reintentar
      </button>
    </div>
  );
}
