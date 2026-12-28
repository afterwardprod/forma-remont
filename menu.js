document.querySelector(".menu-btn").addEventListener("click", function () {
  var open = document.body.classList.toggle("nav-open");
  this.setAttribute("aria-expanded", open ? "true" : "false");
});
