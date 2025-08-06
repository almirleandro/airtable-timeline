import { useEffect, useRef } from "react";
import { parseDate } from "../utils/timelineUtils";

export function useResizeHandler({
  item,
  direction,
  zoomLevel,
  onResizeEnd,
  setGhostItem,
}) {
  const lastDeltaRef = useRef(0);

  useEffect(() => {
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  const onMouseMove = (e) => {
    const diffX = e.clientX - lastDeltaRef.current.startX;
    const deltaDays = Math.round(diffX / zoomLevel);

    if (deltaDays !== lastDeltaRef.current.lastDeltaDays) {
      const newStart = new Date(lastDeltaRef.current.originalStart);
      const newEnd = new Date(lastDeltaRef.current.originalEnd);

      if (direction === "left")
        newStart.setDate(newStart.getDate() + deltaDays);
      if (direction === "right") newEnd.setDate(newEnd.getDate() + deltaDays);

      if (newStart <= newEnd) {
        lastDeltaRef.current.lastDeltaDays = deltaDays;

        setGhostItem({
          ...item,
          start: newStart.toISOString().split("T")[0],
          end: newEnd.toISOString().split("T")[0],
        });
      }
    }
  };

  const onMouseUp = () => {
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);

    const { originalStart, originalEnd, lastDeltaDays } = lastDeltaRef.current;

    const updatedStart = new Date(originalStart);
    const updatedEnd = new Date(originalEnd);

    if (direction === "left")
      updatedStart.setDate(updatedStart.getDate() + lastDeltaDays);
    if (direction === "right")
      updatedEnd.setDate(updatedEnd.getDate() + lastDeltaDays);

    if (updatedStart <= updatedEnd && lastDeltaDays !== 0) {
      const updatedItem = {
        ...item,
        start: updatedStart.toISOString().split("T")[0],
        end: updatedEnd.toISOString().split("T")[0],
      };
      onResizeEnd(updatedItem);
    }

    setGhostItem(null);
  };

  const onMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();

    lastDeltaRef.current = {
      startX: e.clientX,
      originalStart: parseDate(item.start),
      originalEnd: parseDate(item.end),
      lastDeltaDays: 0,
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  return onMouseDown;
}
