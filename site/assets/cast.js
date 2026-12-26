/*
 * The editor on the home page writes its own code, like a teacher at the
 * keyboard. A click into the code stops it, and then the code is yours.
 */
const PER_LETTER = 38;

export function startCast(root, { field, write, run }) {
  const bar = root.querySelector(".cast-bar");
  const button = bar.querySelector("button");
  const line = bar.querySelector("progress");
  const script = field.value;
  let position = 0;
  let timer = null;

  function show(playing) {
    button.classList.toggle("on", playing);
    button.setAttribute("aria-label", playing ? button.dataset.pause : button.dataset.play);
  }
  function pause() {
    clearTimeout(timer);
    timer = null;
    show(false);
  }
  function next() {
    const letter = script[position++];
    // Spaces at the start of a line come at once, as in a real editor.
    while (letter === "\n" && script[position] === " ") position += 1;
    write(script.slice(0, position));
    line.value = position / script.length;
    if (letter === "\n" || position >= script.length) run();
    if (position >= script.length) return pause();
    timer = setTimeout(next, letter === "\n" ? PER_LETTER * 7 : PER_LETTER);
  }
  function play() {
    if (position >= script.length) position = 0;
    show(true);
    next();
  }

  button.addEventListener("click", () => (timer ? pause() : play()));
  field.addEventListener("pointerdown", pause);
  field.addEventListener("keydown", pause);
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  bar.hidden = false;
  line.value = 1;
  position = script.length;
  // People who avoid motion see the finished code.
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches) play();
}
