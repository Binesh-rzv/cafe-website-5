const $ = id => document.getElementById(id);
const fa = n => n.toLocaleString("fa-IR");
const money = n => fa(n) + " تومان";

// ===== THEME =====
const root = document.documentElement;
function paintThemeIcon() {
    const dark = root.dataset.theme === "dark";
    $("themeToggle").textContent = dark ? "☀" : "☾";
    $("themeToggle").title = dark ? "حالت روشن" : "حالت تاریک";
}
$("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    paintThemeIcon();
});
paintThemeIcon();

// ===== OPENING: autofocus, then the iris opens (no skip, no loading feel) =====
document.body.style.overflow = "hidden";
setTimeout(() => $("intro").classList.add("open"), 1900);
setTimeout(() => { $("intro").classList.add("done"); document.body.style.overflow = ""; }, 3300);

// ===== BROKEN IMAGES: keep the gradient =====
document.querySelectorAll("img").forEach(img => {
    const bad = () => { img.removeAttribute("src"); img.alt = ""; };
    img.addEventListener("error", bad);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) bad();
});

// ===== HERO: photos crossfade full-screen =====
const slides = [...document.querySelectorAll(".slide")];
const segs = $("segs");
let cur = 0, timer;
slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", "عکس " + fa(i + 1));
    b.addEventListener("click", () => { show(i); restart(); });
    segs.appendChild(b);
});
function show(i) {
    cur = i;
    slides.forEach((s, k) => s.classList.toggle("on", k === i));
    [...segs.children].forEach((b, k) => b.classList.toggle("on", k === i));
    $("count").textContent = fa(i + 1).padStart(1, "۰") + " / " + fa(slides.length);
}
function restart() { clearInterval(timer); timer = setInterval(() => show((cur + 1) % slides.length), 4800); }
show(0); restart();

// ===== MENU: hover / focus / tap a row to see its photo =====
document.querySelectorAll("[data-price]").forEach(s => { s.textContent = money(Number(s.dataset.price)); });
const rows = [...document.querySelectorAll(".row")];
const panel = $("panel"), pimg = $("pimg");
pimg.addEventListener("error", () => pimg.removeAttribute("src"));
function select(row) {
    rows.forEach(r => r.classList.toggle("on", r === row));
    panel.classList.add("swap");
    setTimeout(() => {
        pimg.src = row.dataset.img;
        $("pname").textContent = row.querySelector("b").textContent;
        $("pdesc").textContent = row.dataset.desc;
        panel.classList.remove("swap");
    }, 220);
}
rows.forEach(r => ["mouseenter", "focus", "click"].forEach(ev => r.addEventListener(ev, () => select(r))));
select(rows[0]);

const buttons = document.querySelectorAll(".category");
buttons.forEach(btn => btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const c = btn.dataset.category;
    let first = null;
    document.querySelectorAll("#list li").forEach(li => {
        const hide = c !== "all" && li.dataset.category !== c;
        li.classList.toggle("hidden", hide);
        if (!hide && !first) first = li.querySelector(".row");
    });
    if (first) select(first);
}));

// ===== SIDE RAIL: highlight the section in view =====
const links = [...document.querySelectorAll(".rail a")];
const rail = $("rail");
const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("on", a.dataset.s === e.target.id));
    rail.classList.toggle("light", e.target.id === "home" || e.target.id === "contact");
}), { threshold: .55 });
document.querySelectorAll("main section").forEach(s => spy.observe(s));

// ===== OPEN / CLOSED (hours: 8:00 to 23:00) =====
(function () {
    const h = new Date().getHours(), open = h >= 8 && h < 23, el = $("status");
    el.classList.toggle("open", open);
    el.textContent = open ? "الان بازیم؛ تا ساعت ۱۱ شب" : "الان بسته‌ایم؛ ساعت ۸ صبح باز می‌شویم";
})();
