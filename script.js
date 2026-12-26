const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll(".faq-list details").forEach((detail) => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;
    document.querySelectorAll(".faq-list details").forEach((other) => {
      if (other !== detail) {
        other.open = false;
      }
    });
  });
});

const tickets = Array.from(document.querySelectorAll(".order-ticket"));
function updateTasting() {
  const count = tickets.filter(t=>t.getAttribute("aria-pressed")==="true").length;
  const n = document.querySelector("#tasting-count");
  const m = document.querySelector("#chef-encouragement");
  if (n) n.textContent=String(count);
  if (m) m.textContent=["Ready when you are!","Great first bite!","One more little win.","Gochisousama! You're all done."][count];
}
tickets.forEach(t=>t.addEventListener("click",()=>{t.setAttribute("aria-pressed",String(t.getAttribute("aria-pressed")!=="true"));updateTasting();}));
document.querySelector(".reset-tasting")?.addEventListener("click",()=>{tickets.forEach(t=>t.setAttribute("aria-pressed","false"));updateTasting();});


// Independent, accessible sushi conveyor selectors. Each belt has its own detail panel.
for (const belt of document.querySelectorAll(".sushi-conveyor")) {
  const plates = Array.from(belt.querySelectorAll(".conveyor-plate"));
  const detail = belt.querySelector(".conveyor-explanation");
  const scroll = belt.querySelector(".conveyor-scroll");
  const step = ()=> (plates[0]?.getBoundingClientRect().width ?? 140) + 10;
  const motion = ()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  plates.forEach(plate=>plate.addEventListener("click",()=>{
    plates.forEach(item=>item.setAttribute("aria-pressed",String(item===plate)));
    detail.querySelector("h3").textContent=plate.dataset.detailTitle;
    detail.querySelector("p").textContent=plate.dataset.detailCopy;
  }));
  belt.querySelector(".conveyor-back")?.addEventListener("click",()=>scroll.scrollBy({left:-step(),behavior:motion()}));
  belt.querySelector(".conveyor-next")?.addEventListener("click",()=>scroll.scrollBy({left:step(),behavior:motion()}));
  const controls=belt.querySelector(".conveyor-controls");
  const update=()=>{const overflow=scroll.scrollWidth>scroll.clientWidth+3; controls.hidden=!overflow;};
  new ResizeObserver(update).observe(scroll);
  update();
}
