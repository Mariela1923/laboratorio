// Selecciona el botón y el menú
const btnMenu = document.getElementById("buttonMenu") || document.getElementById("x");
const menu = document.getElementById("menu");

// Cuando se hace clic en el botón, alterna la clase "mostrar"
btnMenu.addEventListener("click", () => {
  menu.classList.toggle("mostrar");
});