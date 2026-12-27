// 1. قائمة الموبايل
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// 2. الوضع الليلي
const themeBtn = document.getElementById("theme-btn");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
themeBtn.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// 3. فلترة المنيو
const filters = document.querySelectorAll(".filter");
filters.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;
    document.querySelectorAll("article").forEach(function (card) {
      const show = chosen === "all" || card.dataset.category === chosen;
      card.classList.toggle("hidden", !show);
    });
  });
});

// 4. فورم الحجز
const form = document.getElementById("booking-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = true;

    form.querySelectorAll("input").forEach(function (input) {
      const value = input.value.trim();
      let message = "";

      if (value === "") {
        message = "This field is required.";
      } else if (input.id === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
        message = "Enter a valid email.";
      }

      document.getElementById(input.id + "-error").textContent = message;
      input.classList.toggle("invalid", message !== "");
      if (message !== "") valid = false;
    });

    document.getElementById("success").textContent =
      valid ? "Your details are valid. Thank you!" : "";
    if (valid) form.reset();
  });
}