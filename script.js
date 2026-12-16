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
