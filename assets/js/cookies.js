const cookieBanner =
  document.querySelector("#cookie-banner");

const acceptCookies =
  document.querySelector("#accept-cookies");

const declineCookies =
  document.querySelector("#decline-cookies");

const cookieChoice =
  localStorage.getItem("cookie-choice");

if (!cookieChoice) {
  cookieBanner.classList.remove("hidden");
}

acceptCookies.addEventListener("click", () => {
  localStorage.setItem("cookie-choice", "accepted");

  cookieBanner.classList.add("hidden");
});

declineCookies.addEventListener("click", () => {
  localStorage.setItem("cookie-choice", "declined");

  cookieBanner.classList.add("hidden");
});