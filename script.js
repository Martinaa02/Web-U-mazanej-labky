const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const setMenuState = (isOpen) => {
  mainNav.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Zavrieť menu" : "Otvoriť menu");
};

menuToggle.addEventListener("click", () => {
  setMenuState(!mainNav.classList.contains("is-open"));
});

menuToggle.addEventListener("keydown", (event) => {
  if (event.key === " ") {
    event.preventDefault();
    setMenuState(!mainNav.classList.contains("is-open"));
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
    setMenuState(false);
    menuToggle.focus();
  }
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuState(false);
  }
});
