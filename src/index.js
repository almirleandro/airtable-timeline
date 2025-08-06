import React from "react";
import ReactDOM from "react-dom/client";
import timelineItems from "./timelineItems.js";
import Timeline from "./components/Timeline.js";

function App() {
  return (
    <div>
      <h2>Timeline Assignment ✨</h2>
      <h3>How to Use the Timeline</h3>
      <ul>
        <li>
          Zoom In/Out: Use the buttons to adjust the timeline’s day width.
        </li>
        <li>
          Pan: Click and drag horizontally to scroll through the timeline.
        </li>
        <li>Edit Items: Click on an item’s name to edit it inline.</li>
        <li>
          Resize Items: Drag the left or right handle of an item to change its
          start or end date.
        </li>
      </ul>
      <h3>{timelineItems.length} timeline items</h3>
      <Timeline items={timelineItems} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
