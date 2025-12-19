document.addEventListener("DOMContentLoaded", function () {
  let toggle = document.getElementById("menu-toggle");
  let menu = document.getElementById("menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      menu.classList.toggle("active");
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      preloader.classList.add("hide");
      setTimeout(() => {
        preloader.style.display = "none";
      }, 500);
    }
  }, 3000);
});


