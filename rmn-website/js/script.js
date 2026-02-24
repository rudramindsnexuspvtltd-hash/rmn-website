const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("mobileMenu");
const header = document.getElementById("header");


// Open/close menu on hamburger click
hamburger.addEventListener("click", ()=>{
  hamburger.classList.toggle("active");
  menu.classList.toggle("active");
});

// Auto close menu when a link is clicked
menu.querySelectorAll("a").forEach(link=>{
  link.addEventListener("click", ()=>{
    hamburger.classList.remove("active");
    menu.classList.remove("active");
  });
});

// Close menu when clicking outside
document.addEventListener("click", (e)=>{
  const isMenu = menu.contains(e.target);
  const isHamburger = hamburger.contains(e.target);
  if (!isMenu && !isHamburger && menu.classList.contains("active")) {
    hamburger.classList.remove("active");
    menu.classList.remove("active");
  }
});

/* shrink header on scroll */
window.addEventListener("scroll", ()=>{
  if(window.scrollY > 40){
    header.classList.add("shrink");
  }else{
    header.classList.remove("shrink");
  }
});
