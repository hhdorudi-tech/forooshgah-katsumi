
const SearchLoading = () => {
  return (
    <div
      dir="rtl"
      className="flex gap-3 overflow-hidden"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="w-36.25 shrink-0 space-y-2 sm:w-41.25"
        >
          <div className="aspect-4/5 animate-pulse rounded-xl bg-muted" />

          <div className="h-3 w-4/5 animate-pulse rounded bg-muted" />

          <div className="h-3 w-2/5 animate-pulse rounded bg-muted" />
        </div>
      ))}
    </div>
  );
};

export default SearchLoading;
