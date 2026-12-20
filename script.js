"use strict";
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".navigation");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false); menu.focus();
  }
});
const filters = [...document.querySelectorAll(".filters button")];
const cards = [...document.querySelectorAll(".project-card")];
const count = document.querySelector("#project-count");
function setFilter(category) {
  filters.forEach(b => {const selected=b.dataset.filter===category;b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected));});
  let n=0;
  cards.forEach(card => {card.hidden=category!=="all"&&!card.dataset.category.split(" ").includes(category); if(!card.hidden)n++;});
  count.textContent = n + (n===1 ? " project profile" : " project profiles");
}
filters.forEach(b => b.addEventListener("click", () => setFilter(b.dataset.filter)));
document.querySelectorAll('a[href^="#project-"]').forEach(link => link.addEventListener("click", () => {
  setFilter("all");
  document.querySelector(link.getAttribute("href"))?.querySelector("details")?.setAttribute("open", "");
}));
document.getElementById("copy-link").addEventListener("click", async () => {
  const url="https://www.linkedin.com/in/arvind-kumar-961427122/";
  const status=document.getElementById("copy-status");
  try {await navigator.clipboard.writeText(url);status.textContent="LinkedIn profile link copied.";}
  catch {status.textContent="Copy this link: "+url;}
});
document.getElementById("year").textContent = String(new Date().getFullYear());
