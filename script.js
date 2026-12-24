// Tabs: the URL hash (#about, #research, ...) picks the visible section.
const tabs = ["about", "research", "interests"];

function show() {
  const id = tabs.includes(location.hash.slice(1)) ? location.hash.slice(1) : "about";
  document.querySelectorAll("section").forEach(s => s.classList.toggle("active", s.id === "tab-" + id));
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.dataset.tab === id));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", show);
show();

// Paper filters
document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(b => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll(".paper").forEach(p => {
      p.style.display = f === "all" || p.dataset.type === f ? "" : "none";
    });
    // hide a topic heading when none of its papers match
    document.querySelectorAll(".topic").forEach(t => {
      const any = [...t.querySelectorAll(".paper")].some(p => p.style.display !== "none");
      t.classList.toggle("empty", !any);
    });
  });
});
