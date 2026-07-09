export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="flex items-center gap-3 text-sm text-ink-soft">
        <span className="h-2 w-2 animate-ping rounded-full bg-evergreen-500" aria-hidden="true" />
        Loading
      </div>
    </div>
  );
}
