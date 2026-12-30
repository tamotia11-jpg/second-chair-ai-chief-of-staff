const menus = document.querySelectorAll(".site-header details");
function closeOthers(event) {
  for (const menu of menus) {
    if (!menu.contains(event.target)) menu.open = false;
  }
}
document.addEventListener("click", closeOthers);
document.addEventListener("focusin", closeOthers);
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  for (const menu of menus)
    if (menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
});
