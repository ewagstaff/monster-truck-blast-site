const menu = document.querySelector(".menu");
menu.hidden = false;
menu.onclick = () =>
  menu.setAttribute(
    "aria-expanded",
    menu.getAttribute("aria-expanded") !== "true",
  );
document.querySelector("#navigation").onclick = () =>
  menu.setAttribute("aria-expanded", "false");
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    menu.setAttribute("aria-expanded", "false");
    menu.focus();
  }
});

function showCommunity() {
  if (location.hash === "#community")
    document.querySelector("details#community")?.setAttribute("open", "");
}
showCommunity();
window.addEventListener("hashchange", showCommunity);

const shots = document.querySelector("#shots");
if (shots) setupGallery();

function setupGallery() {
  const links = [...shots.children];
  const controls = document.querySelector(".controls");
  const dots = controls.querySelector(".dots");
  const dialog = document.querySelector("dialog");
  const image = dialog.querySelector("img");
  const small = matchMedia("(max-width:680px)");
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  const wrap = (i) => (i + links.length) % links.length;
  let current = 0;
  let enlarged = 0;
  function go(i) {
    const target = links[wrap(i)];
    shots.scrollTo({
      left: target.offsetLeft - links[0].offsetLeft,
      behavior: reduced.matches ? "instant" : "smooth",
    });
  }
  function update() {
    current = Math.round(
      shots.scrollLeft / (links[1].offsetLeft - links[0].offsetLeft),
    );
    Array.from(dots.children).forEach((dot, i) =>
      dot.setAttribute("aria-current", i === current),
    );
  }
  function resize() {
    controls.hidden = !small.matches;
    update();
  }
  function show(i) {
    enlarged = wrap(i);
    image.src = links[enlarged].href;
    image.alt = links[enlarged].firstElementChild.alt;
    dialog.querySelector("span").textContent =
      enlarged + 1 + " / " + links.length;
  }
  links.forEach((link, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Screenshot " + (i + 1));
    dot.onclick = () => go(i);
    dots.append(dot);
    if (dialog.showModal)
      link.onclick = (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        show(i);
        dialog.showModal();
      };
  });
  controls.firstElementChild.onclick = () => go(current - 1);
  controls.lastElementChild.onclick = () => go(current + 1);
  shots.addEventListener("scroll", update, { passive: true });
  small.addEventListener("change", resize);
  resize();
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.querySelector(".viewer button").onclick = () => show(enlarged - 1);
  dialog.querySelector(".viewer button:last-child").onclick = () =>
    show(enlarged + 1);
  dialog.onkeydown = (e) => {
    if (e.key === "ArrowLeft") show(enlarged - 1);
    if (e.key === "ArrowRight") show(enlarged + 1);
  };
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  dialog.onclose = () => {
    links[enlarged].focus({ preventScroll: true });
    if (small.matches) go(enlarged);
  };
}

const phoneReveal = document.querySelector("#phone-reveal");
if (phoneReveal) {
  phoneReveal.addEventListener("click", () => {
    const parts = ["925", "330", "0646"];
    const link = document.createElement("a");
    link.href = "tel:+1" + parts.join("");
    link.textContent = `(${parts[0]}) ${parts[1]}-${parts[2]}`;
    document.querySelector("#phone-number").replaceChildren(link);
    phoneReveal.remove();
    link.focus();
  });
}
