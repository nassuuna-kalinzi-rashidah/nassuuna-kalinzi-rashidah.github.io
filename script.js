const toggle = document.querySelector("#theme-toggle");

toggle.addEventListener("click", function () {
  // NEW: adds the class "dark" to <body> if it's missing, removes it if it's there
  document.body.classList.toggle("dark");

  // NEW: contains() checks if <body> has the class right now (true or false)
  if (document.body.classList.contains("dark")) {
    toggle.textContent = "Light mode";
  } else {
    toggle.textContent = "Dark mode";
  }
});

const form = document.querySelector("form");
const formMessage = document.querySelector("#form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // NEW: .value = what the visitor typed; .trim() removes spaces at the start and end
  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();

  if (name.length < 2) {
    formMessage.textContent = "Please enter your name (at least 2 letters).";
    formMessage.className = "error";
  } else if (!email.includes("@")) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.className = "error";
  } else {
    formMessage.textContent =
      "Thank you, " + name + "! Your message is ready to send.";
    formMessage.className = "success";
    // NEW: empties all the boxes in the form
    form.reset();
  }
});

const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

menuToggle.addEventListener("click", function () {
  mainNav.classList.toggle("open");

  const isOpen = mainNav.classList.contains("open");
  // NEW: changes an attribute in the HTML
  menuToggle.setAttribute("aria-expanded", isOpen);

  if (isOpen) {
    menuToggle.textContent = "\u2715 Close";
  } else {
    menuToggle.textContent = "\u2630 Menu";
  }
});
