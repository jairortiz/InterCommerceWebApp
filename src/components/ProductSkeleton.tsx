export function ProductSkeleton() {
  return(
    <div className="flex flex-col rounded-lg border border-gray-200 bg-white overflow-hidden">
      <div className="aspect-square bg-gray-200 animate-pulse" />
      <div className="flex flex-col gap-2 p-3">
        <div className="h-3 w-1/3 bg-gray-200 rounded animate-pulse" />
        <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
        <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse" />
        <div className="h-5 w-1/4 bg-gray-200 rounded animate-pulse mt-1" />
      </div>
    </div>
  );
}