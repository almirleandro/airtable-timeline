function assignLanes(items) {
  const sortedItems = [...items].sort(
    (a, b) => new Date(a.start) - new Date(b.start)
  );
  const lanes = [];

  function assignItemToLane(item) {
    for (const lane of lanes) {
      if (new Date(lane[lane.length - 1].end) < new Date(item.start)) {
        lane.push(item);
        return;
      }
    }
    lanes.push([item]);
  }

  for (const item of sortedItems) {
    assignItemToLane(item);
  }
  return lanes;
}

function parseDate(dateStr) {
  return new Date(dateStr);
}

function daysBetween(start, end) {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((end - start) / msPerDay);
}

function getTimelineStartEnd(items) {
  const starts = items.map((item) => parseDate(item.start));
  const ends = items.map((item) => parseDate(item.end));
  return [new Date(Math.min(...starts)), new Date(Math.max(...ends))];
}

export { assignLanes, parseDate, daysBetween, getTimelineStartEnd };
