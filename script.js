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

// Profile details stay in one readable panel instead of seven large cards.
const profileSushi = Array.from(document.querySelectorAll(".profile-sushi-button"));
const profileExplanation = document.querySelector("#profile-sushi-explanation");
profileSushi.forEach(button=>button.addEventListener("click",()=>{
  profileSushi.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
  profileExplanation.querySelector("h3").textContent=button.dataset.profileTitle;
  profileExplanation.querySelector("p").textContent=button.dataset.profileCopy;
}));

// The full train fits on desktop; on smaller screens, let the visitor call each car.
const expressScroll = document.querySelector(".express-scroll");
const expressionStep = ()=>expressScroll?.querySelector(".sushi-express-car")?.getBoundingClientRect().width + 9 || 229;
document.querySelector(".express-back")?.addEventListener("click",()=>expressScroll?.scrollBy({left:-expressionStep(),behavior:"smooth"}));
document.querySelector(".express-next")?.addEventListener("click",()=>expressScroll?.scrollBy({left:expressionStep(),behavior:"smooth"}));

const profileTrain = document.querySelector(".profile-express-scroll");
const profileTrainStep = ()=> (profileTrain?.querySelector(".profile-sushi-button")?.getBoundingClientRect().width ?? 115) + 9;
const trainMotion = ()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
document.querySelector(".profile-express-back")?.addEventListener("click",()=>profileTrain?.scrollBy({left:-profileTrainStep(),behavior:trainMotion()}));
document.querySelector(".profile-express-next")?.addEventListener("click",()=>profileTrain?.scrollBy({left:profileTrainStep(),behavior:trainMotion()}));
