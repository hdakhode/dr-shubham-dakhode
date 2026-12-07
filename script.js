
document.querySelectorAll(".menu").forEach(btn=>btn.addEventListener("click",()=>document.querySelector(".links").classList.toggle("open")));
document.querySelectorAll("form[data-contact]").forEach(form=>form.addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(form);
  const name=data.get("name"), email=data.get("email"), message=data.get("message");
  const subject=encodeURIComponent("Website enquiry from "+name);
  const body=encodeURIComponent("Name: "+name+"\nEmail: "+email+"\n\nMessage:\n"+message);
  window.location.href="mailto:drshubhamorthodoc@gmail.com?subject="+subject+"&body="+body;
  document.getElementById("form-status").textContent="Your email app should open with the enquiry prepared. Please press Send there.";
}));


document.querySelectorAll(".specialty-tabs").forEach(tablist => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.dataset.panel)).filter(Boolean);
  function activate(tab) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", selected ? "true" : "false");
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.id !== tab.dataset.panel; });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      activate(tabs[next]);
      tabs[next].focus();
    });
  });
  tabs.forEach((tab, index) => { tab.tabIndex = index === 0 ? 0 : -1; });
});


/* Scroll reveal: progressive enhancement, including all pre-marked reveal elements */
const revealItems = document.querySelectorAll(
  ".reveal, main > section, .reference-specialty-card, .specialty-card, .tile, .timeline article, .contact-card, .form-card, .location-card, .reference-location-inner"
);
revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.setProperty("--reveal-delay", `${(index % 4) * 85}ms`);
});

/* Only hide reveal elements after this script has successfully started.
   If JavaScript is unavailable, the page remains fully readable. */
document.documentElement.classList.add("js-reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

const panelHash = window.location.hash;
if (panelHash && document.querySelector(".specialty-tabs")) {
  const tab = document.querySelector(`[data-panel="${panelHash.slice(1)}"]`);
  if (tab) tab.click();
}
