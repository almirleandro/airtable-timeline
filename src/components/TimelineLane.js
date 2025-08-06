import React, { useState } from "react";
import TimelineItem from "./TimelineItem";

export default function TimelineLane({
  lane,
  timelineStart,
  setTimelineData,
  zoomLevel,
}) {
  const [ghostItem, setGhostItem] = useState(null);

  const handleResizeEnd = (updatedItem) => {
    setTimelineData((prev) => {
      const updated = prev.map((it) =>
        it.id === updatedItem.id ? updatedItem : it
      );
      return updated;
    });
  };

  const handleEditName = (id, newName) => {
    setTimelineData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, name: newName } : item))
    );
  };

  const itemsToRender = lane.map((item) =>
    ghostItem && item.id === ghostItem.id ? ghostItem : item
  );

  if (ghostItem) {
    const idx = itemsToRender.findIndex((i) => i.id === ghostItem.id);
    if (idx !== -1) itemsToRender[idx] = ghostItem;
  }

  return (
    <div
      className="timeline-lane"
      style={{ gridAutoColumns: `${zoomLevel}px` }}
    >
      {itemsToRender.map((item) => (
        <TimelineItem
          key={item.id}
          item={item}
          timelineStart={timelineStart}
          zoomLevel={zoomLevel}
          isGhost={ghostItem?.id === item.id}
          setGhostItem={setGhostItem}
          onResizeEnd={handleResizeEnd}
          onEditName={handleEditName}
        />
      ))}
    </div>
  );
}
