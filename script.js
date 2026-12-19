// Si una imagen todavía no existe, muestra un espacio vacío en su lugar.
document.querySelectorAll(".marco img, .marco-banner img").forEach(function (img) {
  function marcarVacio() {
    img.parentElement.classList.add("sin-imagen");
  }

  if (img.complete && img.naturalWidth === 0) {
    marcarVacio();
  } else {
    img.addEventListener("error", marcarVacio);
  }
});
