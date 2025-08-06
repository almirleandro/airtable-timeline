import React, { useState } from "react";
import { daysBetween, parseDate } from "../utils/timelineUtils";
import { useResizeHandler } from "../hooks/useResizeHandler";

export default function TimelineItem({
  item,
  timelineStart,
  zoomLevel,
  isGhost,
  setGhostItem,
  onResizeEnd,
  onEditName,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(item.name);

  const startOffset = daysBetween(timelineStart, parseDate(item.start));
  const duration = daysBetween(parseDate(item.start), parseDate(item.end)) + 1;

  const handleStartResize = useResizeHandler({
    item,
    direction: "left",
    zoomLevel,
    setGhostItem,
    onResizeEnd,
  });

  const handleEndResize = useResizeHandler({
    item,
    direction: "right",
    zoomLevel,
    setGhostItem,
    onResizeEnd,
  });

  const handleEdit = () => {
    setIsEditing(true);
    setEditValue(item.name);
  };

  const handleChange = (e) => setEditValue(e.target.value);

  const handleBlur = () => {
    const newName = editValue.trim();
    if (newName && newName !== item.name) {
      onEditName(item.id, newName);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleBlur();
    } else if (e.key === "Escape") {
      setIsEditing(false);
      setEditValue(item.name);
    }
  };

  return (
    <div
      className={`timeline-item ${isGhost ? "ghost" : ""}`}
      style={{ gridColumn: `${startOffset + 1} / span ${duration}` }}
      title={item.name}
    >
      <div className="resize-handle left" onMouseDown={handleStartResize} />
      <div className="item-content" onClick={handleEdit}>
        {isEditing ? (
          <input
            autoFocus
            type="text"
            value={editValue}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="timeline-edit-input"
          />
        ) : (
          item.name
        )}
      </div>
      <div className="resize-handle right" onMouseDown={handleEndResize} />
    </div>
  );
}
