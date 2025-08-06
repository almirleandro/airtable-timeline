import { daysBetween } from "../utils/timelineUtils";

export default function TimelineHeader({
  zoomLevel,
  timelineStart,
  timelineEnd,
}) {
  const totalDays = daysBetween(timelineStart, timelineEnd);

  return (
    <div
      className="timeline-header"
      style={{ gridAutoColumns: `${zoomLevel}px` }}
    >
      {Array.from({ length: totalDays + 1 }, (_, i) => {
        const date = new Date(timelineStart);
        date.setDate(date.getDate() + i);
        return (
          <div key={i} className="timeline-date">
            {date.toISOString().split("T")[0]}
          </div>
        );
      })}
    </div>
  );
}
