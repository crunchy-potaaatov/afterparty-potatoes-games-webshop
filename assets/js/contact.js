const contactForm = document.querySelector("#contact-form");
const contactMessage = document.querySelector("#contact-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  contactForm.reset();

  contactMessage.classList.remove("hidden");

  window.scrollTo({
    top: contactMessage.offsetTop - 140,
    behavior: "smooth"
  });
});