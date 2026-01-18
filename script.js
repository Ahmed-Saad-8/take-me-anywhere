// Block right-click
document.addEventListener("contextmenu", (e) => e.preventDefault());

// Block F12 key
document.addEventListener("keydown", (e) => {
  if (e.key === "F12") e.preventDefault();
});
