// Page behaviour: mobile menu (modal dialog), route progress in the header, object type switch in #plots.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Mobile menu: <dialog> opened modally (focus stays inside, Esc closes natively).
const menu = document.getElementById("menu") as HTMLDialogElement | null;
const opener = document.querySelector<HTMLButtonElement>("[data-menu-open]");
if (menu && opener && typeof menu.showModal === "function") {
  opener.setAttribute("aria-expanded", "false");
  opener.addEventListener("click", () => { menu.showModal(); opener.setAttribute("aria-expanded", "true"); });
  menu.querySelector("[data-menu-close]")?.addEventListener("click", () => menu.close());
  menu.querySelectorAll("[data-menu-link]").forEach((a) => a.addEventListener("click", () => menu.close()));
  menu.addEventListener("close", () => { opener.setAttribute("aria-expanded", "false"); opener.focus({ preventScroll: true }); });
}

// 2. Route progress: the boundary under the header fills up to the current station.
const fill = document.querySelector<HTMLElement>("[data-route-fill]");
const stationOf: Record<string, number> = { hero: 0, plots: 0.25, documents: 0.5, networks: 0.75, build: 1, invest: 1, team: 1, contacts: 1 };
if (fill && "IntersectionObserver" in window) {
  const sections = Object.keys(stationOf).map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) fill.style.setProperty("--p", String(stationOf[e.target.id] ?? 0));
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));
}

// 3. Object type switch: filters static rows, list height fixed so nothing jumps.
const tabs = document.querySelector<HTMLElement>("[data-tabs]");
const list = document.querySelector<HTMLElement>("[data-reg]");
if (tabs && list) {
  const rows = Array.from(list.querySelectorAll<HTMLElement>("li[data-kind]"));
  const buttons = Array.from(tabs.querySelectorAll<HTMLButtonElement>("button[data-kind]"));
  const show = (kind: string) => rows.forEach((r) => { r.hidden = r.dataset.kind !== kind; });
  const fixHeight = () => {
    list.style.removeProperty("--reg-h");
    let max = 0;
    for (const b of buttons) { show(b.dataset.kind ?? ""); max = Math.max(max, list.offsetHeight); }
    const current = buttons.find((b) => b.getAttribute("aria-pressed") === "true");
    show(current?.dataset.kind ?? "plots");
    list.style.setProperty("--reg-h", `${max}px`);
  };
  fixHeight();
  window.addEventListener("resize", fixHeight, { passive: true });
  buttons.forEach((b) => b.addEventListener("click", () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const kind = b.dataset.kind ?? "plots";
    if (reduce) { show(kind); return; }
    list.classList.add("is-fading");
    window.setTimeout(() => { show(kind); list.classList.remove("is-fading"); }, 250);
  }));
}
