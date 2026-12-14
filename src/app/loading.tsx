import "@/styles/pages.css";

export default function Loading() {
  return (
    <div className="loading-page" role="status" aria-live="polite">
      <div className="container loading-inner">
        <span className="loading-bar" aria-hidden />
        <span className="mono">Resolving the Brand Universe…</span>
      </div>
    </div>
  );
}
