const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav-links");

// toggle open/close
hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
  hamburger.classList.toggle("open");
});

// auto close when link clicked
if (nav) {
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      hamburger.classList.remove("open");
    });
  });
}
