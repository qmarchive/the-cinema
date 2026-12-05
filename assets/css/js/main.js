/* THE CINEMA ARCHIVE — homepage interactions */ const quoteLibrary = {
blade: { quote: "“All those moments will be lost in time, like tears in
rain.”", attribution: "— BLADE RUNNER 2049 (2017)" }, mood: { quote:
"“We won't be like them.”", attribution: "— IN THE MOOD FOR LOVE (2000)"
}, her: { quote: "“Sometimes I think I have felt everything I'm ever
gonna feel.”", attribution: "— HER (2013)" }, budapest: { quote: "“There
are still faint glimmers of civilization left in this barbaric
slaughterhouse that was once known as humanity.”", attribution: "— THE
GRAND BUDAPEST HOTEL (2014)" } }; const quoteText =
document.getElementById("quoteText"); const quoteAttribution =
document.getElementById("quoteAttribution"); const filmButtons =
document.querySelectorAll(".film-choice"); filmButtons.forEach((button)
=> { button.addEventListener("click", () => { const film =
quoteLibrary[button.dataset.film]; if (!film) return;
quoteText.textContent = film.quote; quoteAttribution.textContent =
film.attribution; filmButtons.forEach((item) =>
item.setAttribute("aria-pressed", String(item === button))); }); }); /*
Search as-you-type across homepage essay and film entries. */ const
searchForm = document.getElementById("siteSearchForm"); const
searchInput = document.getElementById("siteSearch"); const
searchableItems = document.querySelectorAll(".searchable-item"); const
emptyMessage = document.querySelector(".search-empty"); function
filterSearch(value) { const query =
value.trim().toLocaleLowerCase("vi"); let matches = 0;
searchableItems.forEach((item) => { const text = ((item.dataset.search
|| "") + " " + item.textContent).toLocaleLowerCase("vi"); const visible
= !query || text.includes(query); item.hidden = !visible; if (visible)
matches++; }); if (emptyMessage) emptyMessage.hidden = !query ||
matches > 0; } if (searchInput) searchInput.addEventListener("input", ()
=> filterSearch(searchInput.value)); if (searchForm)
searchForm.addEventListener("submit", (event) => {
event.preventDefault(); filterSearch(searchInput ? searchInput.value :
""); }); /* Panel buttons: collapse, enlarge, or fade out and return. */
document.querySelectorAll("[data-panel-action]").forEach((button) => {
button.addEventListener("click", () => { const panel =
button.closest(".panel"); if (!panel) return; const action =
button.dataset.panelAction; if (action === "minimize")
panel.classList.toggle("is-minimized"); if (action === "maximize") {
const active = panel.classList.contains("is-maximized");
document.querySelectorAll(".panel.is-maximized").forEach((item) =>
item.classList.remove("is-maximized")); if (!active)
panel.classList.add("is-maximized"); } if (action === "close") {
panel.classList.remove("is-maximized", "is-minimized");
panel.classList.add("is-hidden"); window.setTimeout(() => {
panel.classList.remove("is-hidden");
panel.classList.add("is-restoring"); window.setTimeout(() =>
panel.classList.remove("is-restoring"), 750); }, 1800); } }); }); /*
Decorative window controls on the whole page frame. */ const shell =
document.querySelector(".shell"); const restoreArea =
document.getElementById("windowRestore"); const restoreButton =
document.getElementById("restoreButton");
document.querySelectorAll("[data-window-action]").forEach((button) => {
button.addEventListener("click", () => { if (!shell) return; const
action = button.dataset.windowAction; if (action === "minimize")
shell.classList.toggle("shell-minimized"); if (action === "maximize")
shell.classList.toggle("shell-maximized"); if (action === "close") {
shell.classList.add("shell-hidden"); if (restoreArea) restoreArea.hidden
= false; } }); }); if (restoreButton && shell) {
restoreButton.addEventListener("click", () => {
shell.classList.remove("shell-hidden", "shell-minimized",
"shell-maximized"); if (restoreArea) restoreArea.hidden = true;
shell.classList.add("shell-restoring"); window.setTimeout(() =>
shell.classList.remove("shell-restoring"), 750); }); }
