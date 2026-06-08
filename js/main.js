(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("is-active");
      nav.classList.toggle("is-open");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("is-active");
        nav.classList.remove("is-open");
      });
    });
  }

  document.querySelectorAll(".contact-form").forEach((form) => {
    const success = form.parentElement.querySelector(".form-success");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      form.reset();
      form.hidden = true;

      if (success) {
        success.classList.add("is-visible");
      }
    });
  });
})();
