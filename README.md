# 🗓️ Timeline Assignment

An interactive timeline built with React.

## ✨ What I Like About My Implementation

- **Modular & Maintainable Structure**: The project is broken into well-defined components (`Timeline`, `TimelineLane`, `TimelineItem`, etc.) with reusable hooks and utility files.
- **Inline Editing**: Users can click on items to rename them quickly.
- **Resizable Items**: Each timeline item can be resized horizontally using draggable handles to change start/end dates.
- **Zoom & Pan**: Users can zoom in/out to view the entire timeline and pan horizontally via mouse drag.
- **Smooth UI**: Ghost previews during resizing and transitions make interactions feel fluid and responsive.
- **Minimal External Dependencies**: The timeline is built using only React and plain CSS, making it lightweight and easy to maintain.

## 🔁 What I'd Change If I Did It Again

- **Responsive Design Enhancements**: While the timeline works well on desktops, I’d refine the mobile experience with touch-based resizing, panning, and zoom controls.
- **Drag & Drop Item Repositioning**: I’d add the ability to drag entire items (not just resize) to adjust both start and end dates, allowing for full repositioning on the timeline.
- **Improved Accessibility**: Add keyboard accessibility for all interactions, including resizing and panning.
- **Undo/Redo Functionality**: Allow reverting changes (e.g. resizing or editing).

## 🧠 Design Decisions

- **Inspiration**: The interface was loosely inspired by Jira and Notion designs for timelines.
- **Componentization**: To keep the code clean and readable, core functionality like resizing (`useResizeHandler.js`) and timeline utilities (`timelineUtils.js`) were separated from UI components.
- **CSS**: Plain CSS was used to ensure simplicity and flexibility.
- **Panning Implementation**: Horizontal timeline navigation is implemented with onMouseDown, onMouseMove, and onMouseUp events.

## 🧪 How I Would Test This

If I had more time, I would:

### ✅ Unit Tests

Use **Jest** and **React Testing Library** to test:

- Utility functions (`daysBetween`, `assignLanes`, etc.)
- Item editing and resizing logic
- State updates for zoom and pan

### 🧱 Visual Regression Tests

- Snapshot testing for key UI states (ghost state, resize in progress)
- Style consistency across zoom levels

## 🏁 Getting Started

```bash
npm install
npm start
```

Then visit: [http://localhost:1234](http://localhost:1234)

## 📌 Final Notes

This was a fun and challenging project, requiring a good balance between UI precision and React state logic. The final result is a solid base for any timeline or scheduling feature in a broader app.
