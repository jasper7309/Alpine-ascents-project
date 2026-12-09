export function SectionLoading({ label = "Loading mountain notes" }) {
  return (
    <div className="section-status" role="status" aria-live="polite">
      <span className="status-mark" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function SectionError() {
  return (
    <p className="section-error" role="alert">
      These notes could not be loaded. Please try again in a moment.
    </p>
  );
}