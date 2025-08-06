import { useRef, useState, useEffect } from "react";

export default function useDragScroll() {
  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const [isDraggingState, setIsDraggingState] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging.current || !scrollRef.current) return;
      const dx = e.clientX - startX.current;
      scrollRef.current.scrollLeft = scrollLeftStart.current - dx;
    };

    const handleMouseUp = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      setIsDraggingState(false);
      scrollRef.current?.classList.remove("dragging");
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const onMouseDown = (e) => {
    if (!scrollRef.current) return;
    isDragging.current = true;
    setIsDraggingState(true);
    startX.current = e.clientX;
    scrollLeftStart.current = scrollRef.current.scrollLeft;
    scrollRef.current.classList.add("dragging");
  };

  return {
    scrollRef,
    isDraggingState,
    onMouseDown,
  };
}
