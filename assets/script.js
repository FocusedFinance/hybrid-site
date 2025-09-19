// Modal open/close logic
const modal = document.getElementById("modal");
const previewBtn = document.getElementById("previewBtn");
const closeModal = document.getElementById("closeModal");

if (previewBtn && modal && closeModal) {
  previewBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  });

  closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  });
}
