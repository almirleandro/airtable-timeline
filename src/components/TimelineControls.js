export default function TimelineControls({ zoomLevel, setZoomLevel }) {
  const MIN_ZOOM = 25;
  const MAX_ZOOM = 200;
  const ZOOM_STEP = 25;

  const zoomIn = () => {
    setZoomLevel((z) => Math.min(z + ZOOM_STEP, MAX_ZOOM));
  };

  const zoomOut = () => {
    setZoomLevel((z) => Math.max(z - ZOOM_STEP, MIN_ZOOM));
  };

  return (
    <div className="timeline-controls">
      <button onClick={zoomOut} disabled={zoomLevel === MIN_ZOOM}>
        Zoom Out −
      </button>
      <button onClick={zoomIn} disabled={zoomLevel === MAX_ZOOM}>
        Zoom In +
      </button>
      <span className="zoom-level-display">Zoom: {zoomLevel}%</span>
    </div>
  );
}
