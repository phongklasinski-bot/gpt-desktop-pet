const pet = document.querySelector("#pet");
const bubble = document.querySelector("#bubble");

const messages = [
  "今天也要好好摸鱼",
  "我在呢",
  "喂我一颗杨梅",
  "省电模式启动",
  "先喝口水，再拯救世界",
  "这个想法有点可爱",
  "陪你发会儿呆",
  "正在认真地假装思考"
];

let pointerDownAt;
let dragging = false;
let hideTimer;

function pointFromEvent(event) {
  return { x: Math.round(event.screenX), y: Math.round(event.screenY) };
}

function hideBubble() {
  bubble.classList.remove("visible");
  clearTimeout(hideTimer);
}

function showRandomMessage() {
  const previous = bubble.textContent;
  const choices = messages.filter((message) => message !== previous);
  bubble.textContent = choices[Math.floor(Math.random() * choices.length)];
  bubble.classList.add("visible");
  pet.classList.remove("clicked");
  void pet.offsetWidth;
  pet.classList.add("clicked");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(hideBubble, 4200);
}

pet.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  pointerDownAt = pointFromEvent(event);
  dragging = false;
  pet.setPointerCapture(event.pointerId);
  window.petAPI.startDrag(pointerDownAt);
});

pet.addEventListener("pointermove", (event) => {
  if (!pointerDownAt) return;
  const point = pointFromEvent(event);
  const distance = Math.hypot(point.x - pointerDownAt.x, point.y - pointerDownAt.y);

  if (distance > 4) dragging = true;
  if (dragging) window.petAPI.moveDrag(point);
});

pet.addEventListener("pointerup", (event) => {
  pointerDownAt = undefined;
  window.petAPI.endDrag();
  pet.releasePointerCapture(event.pointerId);

  if (!dragging) showRandomMessage();
  dragging = false;
});

pet.addEventListener("pointercancel", () => {
  pointerDownAt = undefined;
  dragging = false;
  window.petAPI.endDrag();
});

document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  window.petAPI.showContextMenu();
});

window.petAPI.onHideBubble(hideBubble);
