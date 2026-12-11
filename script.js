const previewTriggers = document.querySelectorAll("[data-preview]");
let activePreview = null;
let activeTrigger = null;

function openPreview(trigger) {
  const preview = document.getElementById(trigger.dataset.preview);
  activePreview = preview;
  activeTrigger = trigger;
  preview.hidden = false;
  preview.setAttribute("aria-hidden", "false");
  document.body.classList.add("preview-open");
  requestAnimationFrame(() => preview.classList.add("is-open"));
  preview.querySelector(".preview-close").focus();
}

function closePreview() {
  if (!activePreview) return;

  activePreview.classList.remove("is-open");
  activePreview.setAttribute("aria-hidden", "true");
  document.body.classList.remove("preview-open");
  const previewToHide = activePreview;
  window.setTimeout(() => {
    previewToHide.hidden = true;
  }, 240);
  activeTrigger.focus();
  activePreview = null;
}

previewTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => openPreview(trigger));
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPreview(trigger);
    }
  });
});

document.addEventListener("click", (event) => {
  if (event.target.matches("[data-close-preview]")) {
    closePreview();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activePreview) {
    closePreview();
  }
});
