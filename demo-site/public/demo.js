const filters = document.querySelector("#filters");
const rooms = [...document.querySelectorAll("[data-room]")];
const counter = document.querySelector("#room-counter");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  const { filter } = button.dataset;
  for (const option of filters.querySelectorAll("button")) {
    option.setAttribute("aria-pressed", String(option === button));
  }
  let count = 0;
  for (const room of rooms) {
    const visible = filter === "all" || (
      filter === "locked" ? room.hasAttribute("data-locked") : room.dataset.light === filter
    );
    room.hidden = !visible;
    if (visible) count++;
  }
  counter.textContent = `Showing ${count} of ${rooms.length} sample classrooms`;
});
