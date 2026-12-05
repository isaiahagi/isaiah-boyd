/** The animated night meadow behind the home page: a still poster, then the live Unity scene. */
export function MeadowBackground() {
  return (
    <div className="meadow" aria-hidden="true">
      <iframe src="/meadow/" title="Night meadow background" tabIndex={-1} />
    </div>
  );
}
