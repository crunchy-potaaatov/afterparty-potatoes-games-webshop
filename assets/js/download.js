const downloadForm = document.querySelector("#download-form");
const platformSelect = document.querySelector("#platform");
const platformText = document.querySelector("#platform-text");
const downloadMessage = document.querySelector("#download-message");

function updatePlatformText() {
  const platform = platformSelect.value;

  if (platform === "windows") {
    platformText.textContent = "Selected platform: Windows";
  } else if (platform === "macos") {
    platformText.textContent = "Selected platform: macOS";
  } else if (platform === "linux") {
    platformText.textContent = "Selected platform: Linux";
  } else {
    platformText.textContent = "Please select a platform.";
  }
}

platformSelect.addEventListener("change", updatePlatformText);

downloadForm.addEventListener("submit", (event) => {
  event.preventDefault();

  downloadMessage.classList.remove("hidden");
  downloadMessage.textContent =
    "Mock download started. No real file has been downloaded.";
});