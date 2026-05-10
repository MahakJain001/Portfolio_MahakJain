const toggleBtn = document.getElementById("toggle-btn");
const themeIcon = toggleBtn.querySelector("img");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")) {
    themeIcon.src = "moon.png"; // show moon in dark mode
  } else {
    themeIcon.src = "sun.png";  // show sun in light mode
  }
});
// Hide/Show Navbar on Scroll
let lastScrollTop = 0;
let navbar = document.querySelector("nav");

window.addEventListener("scroll", function() {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    // scrolling down → hide navbar
    navbar.style.top = "-60px"; 
  } else {
    // scrolling up → show navbar
    navbar.style.top = "0";
  }
  lastScrollTop = scrollTop;
});
