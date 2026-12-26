/*
 * Videos that play in the lesson and never lead away from it. YouTube is asked
 * for nothing until somebody presses play. From then on:
 *
 *   - The sandbox allows no new windows, so no link in the player opens YouTube.
 *   - While the video runs, the player is inert: its links and "More videos"
 *     can't be reached, and site.css keeps them outside the picture. The
 *     buttons below the picture control the video instead.
 *   - The player closes at the end, before YouTube suggests other videos, and
 *     also if another video begins.
 */
const YOUTUBE = "https://www.youtube-nocookie.com";
const ENDED = 0, PLAYING = 1, PAUSED = 2, LOADING = 3;
let closeOther = () => {};

export function startVideo(box, { lang }) {
  const $ = (selector) => box.querySelector(selector);
  const [cover, bar, problem, play, position, time, mute, speed, captions, full] =
    [".player", ".video-bar", ".video-problem", ".video-play", ".video-position", ".video-time", ".video-mute", ".video-speed", ".video-captions", ".video-full"].map($);
  let frame, video, state, seconds, length, moved, timer, dragging, captioned;

  const send = (message) => frame?.contentWindow?.postMessage(JSON.stringify({ id: 1, channel: "widget", ...message }), YOUTUBE);
  const command = (func, ...args) => send({ event: "command", func, args });
  const digits = (value) => value.toLocaleString(lang === "bn" ? "bn-BD" : "en", { minimumIntegerDigits: 2, useGrouping: false });
  const clock = (value) => [...(value >= 3600 ? [value / 3600] : []), (value / 60) % 60, value % 60].map((part) => digits(Math.floor(part))).join(":");

  function showTime(value) {
    if (Number(position.max) !== length) position.max = length;
    position.value = value;
    time.textContent = `${clock(value)} / ${clock(length)}`;
    position.setAttribute("aria-valuetext", time.textContent);
  }
  function showPlaying(playing) {
    play.classList.toggle("on", playing);
    play.setAttribute("aria-label", playing ? play.dataset.pause : play.dataset.play);
  }

  function close() {
    if (!frame) return;
    const inside = box.contains(document.activeElement);
    clearInterval(timer);
    removeEventListener("message", listen);
    if (document.fullscreenElement === box) document.exitFullscreen();
    frame.remove();
    frame = null;
    box.classList.remove("open");
    bar.hidden = true;
    cover.hidden = false;
    if (inside) cover.focus();
  }

  function fail() {
    close();
    problem.hidden = false;
  }

  function listen({ origin, source, data }) {
    if (origin !== YOUTUBE || source !== frame.contentWindow || typeof data !== "string") return;
    let event, info;
    try { ({ event, info } = JSON.parse(data)); } catch { return; }
    if (event === "onError") return fail();
    if (event !== "initialDelivery" && event !== "infoDelivery") return;
    const id = info.videoData?.video_id;
    if (info.playerState === ENDED || (id && id !== video)) return close();

    if (info.playerState !== undefined && info.playerState !== state) {
      state = info.playerState;
      moved = Date.now();
      showPlaying(state === PLAYING);
    }
    if (info.duration) length = Math.floor(info.duration);
    if (info.muted !== undefined) mute.setAttribute("aria-pressed", String(info.muted));
    if (info.playbackRate) speed.value = String(info.playbackRate);
    if (info.currentTime !== undefined && info.currentTime !== seconds) {
      if (seconds !== undefined && state === PLAYING) {
        moved = Date.now();
        bar.hidden = false;
        if (document.activeElement === frame) play.focus({ preventScroll: true });
        frame.inert = true;
      }
      seconds = info.currentTime;
      if (length && !dragging) showTime(Math.floor(seconds));
    }
  }

  function open() {
    closeOther();
    closeOther = close;
    video = box.dataset.video;
    state = seconds = undefined;
    length = 0;
    dragging = captioned = false;
    moved = Date.now();
    captions.setAttribute("aria-pressed", "false");
    problem.hidden = true;

    frame = document.createElement("iframe");
    frame.title = $("strong").textContent;
    frame.allow = "autoplay; encrypted-media";
    frame.referrerPolicy = "strict-origin-when-cross-origin"; // YouTube refuses to play without it.
    frame.setAttribute("sandbox", "allow-scripts allow-same-origin");
    frame.src = `${YOUTUBE}/embed/${video}?${new URLSearchParams({ autoplay: 1, controls: 0, disablekb: 1, enablejsapi: 1, fs: 0, iv_load_policy: 3, playsinline: 1, rel: 0, start: box.dataset.start ?? 0, origin: location.origin })}`;
    frame.addEventListener("load", () => send({ event: "listening" }));
    addEventListener("message", listen);
    cover.hidden = true;
    cover.before(frame);
    box.classList.add("open");
    frame.focus();

    // Advertisements and questions of the browser have their own buttons. Then the video stands still, and the learner may use them.
    timer = setInterval(() => {
      const still = Date.now() - moved;
      if (state === undefined) {
        send({ event: "listening" });
        if (still > 30_000) return fail(); // YouTube doesn't answer.
      }
      if (state !== PAUSED && still > (state === LOADING ? 20_000 : 3000)) frame.inert = false;
    }, 1000);
  }

  const toggle = () => command(state === PLAYING ? "pauseVideo" : "playVideo");
  cover.addEventListener("click", open);
  play.addEventListener("click", toggle);
  $(".video-screen").addEventListener("click", () => { if (frame?.inert) toggle(); });
  position.addEventListener("input", () => { dragging = true; showTime(Number(position.value)); });
  position.addEventListener("change", () => { dragging = false; moved = Date.now(); command("seekTo", Number(position.value), true); });
  mute.addEventListener("click", () => command(mute.getAttribute("aria-pressed") === "true" ? "unMute" : "mute"));
  speed.addEventListener("change", () => command("setPlaybackRate", Number(speed.value)));
  captions.addEventListener("click", () => {
    captioned = !captioned;
    captions.setAttribute("aria-pressed", String(captioned));
    command("loadModule", "captions");
    command("setOption", "captions", "track", captioned ? { languageCode: "en" } : {});
  });
  full.hidden = !document.fullscreenEnabled;
  full.addEventListener("click", () => (document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen()).catch(() => { full.hidden = true; }));
}
