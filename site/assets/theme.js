// Runs before the page is drawn, so that a saved theme doesn't flash.
try {
  const theme = localStorage.getItem("theme");
  if (theme) document.documentElement.dataset.theme = theme;
} catch { /* Storage can be blocked. */ }
