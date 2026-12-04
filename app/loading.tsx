export default function Loading() {
  return (
    <div className="route-loading-shell" role="status" aria-live="polite">
      <span className="route-loading" aria-hidden="true">
        <span className="route-loading-bar" />
      </span>
      <div className="route-loading-message">
        <span className="route-loading-spinner" aria-hidden="true" />
        <span>Preparing your holiday inspiration...</span>
      </div>
    </div>
  );
}
