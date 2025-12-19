document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      preloader.classList.add("hide");
      setTimeout(() => {
        preloader.style.display = "none";
      }, 500); // tunggu animasi fade-out
    }
  }, 3000); // tampil 3 detik
});
