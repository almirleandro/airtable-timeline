import React, { useMemo, useState } from "react";
import { assignLanes, getTimelineStartEnd } from "../utils/timelineUtils";
import useDragScroll from "../hooks/useDragScroll";
import TimelineControls from "./TimelineControls";
import TimelineLane from "./TimelineLane";
import TimelineHeader from "./TimelineHeader";

export default function Timeline({ items }) {
  const [timelineData, setTimelineData] = useState(items);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [timelineStart, timelineEnd] = getTimelineStartEnd(timelineData);
  const lanes = useMemo(() => assignLanes(timelineData), [timelineData]);

  const { scrollRef, isDraggingState, onMouseDown } = useDragScroll();

  return (
    <div>
      <TimelineControls zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />

      <div
        ref={scrollRef}
        className={`timeline-scroll-container ${
          isDraggingState ? "dragging" : ""
        }`}
        onMouseDown={onMouseDown}
        onMouseLeave={() => scrollRef.current?.classList.remove("dragging")}
      >
        <div className="timeline">
          <TimelineHeader
            zoomLevel={zoomLevel}
            timelineStart={timelineStart}
            timelineEnd={timelineEnd}
          />
          {lanes.map((lane, laneIndex) => (
            <TimelineLane
              key={laneIndex}
              lane={lane}
              timelineStart={timelineStart}
              setTimelineData={setTimelineData}
              zoomLevel={zoomLevel}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
