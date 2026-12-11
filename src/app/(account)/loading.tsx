export default function AccountLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div role="status" aria-label="Loading" className="h-8 w-8 animate-spin rounded-full border-2 border-ink/10 border-t-brand" />
    </div>
  );
}
