const loginOption =
  document.querySelector("#login-option");

const guestOption =
  document.querySelector("#guest-option");

const accountChoice =
  document.querySelector("#account-choice");

const checkoutSection =
  document.querySelector("#checkout-section");

const successSection =
  document.querySelector("#success-section");

const checkoutForm =
  document.querySelector("#checkout-form");

const editionSelect =
  document.querySelector("#edition");

const priceText =
  document.querySelector("#price");

function openCheckout() {
  accountChoice.classList.add("hidden");

  checkoutSection.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

loginOption.addEventListener(
  "click",
  openCheckout
);

guestOption.addEventListener(
  "click",
  openCheckout
);

function updatePrice() {
  const selectedEdition = editionSelect.options[editionSelect.selectedIndex];
  const price = selectedEdition.dataset.price;

  priceText.textContent = `Total: €${price}`;
}

editionSelect.addEventListener("change", updatePrice);

updatePrice();

checkoutForm.addEventListener(
  "submit",
  (event) => {

    event.preventDefault();

    checkoutSection.classList.add("hidden");

    successSection.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
);