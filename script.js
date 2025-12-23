document.addEventListener("DOMContentLoaded", () => {
  const portfolioItems = document.querySelectorAll(".portfolio-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.getElementById("close-lightbox");
  const zoomInBtn = document.getElementById("zoom-in");
  const zoomOutBtn = document.getElementById("zoom-out");
  const downloadBtn = document.getElementById("download-img");

  let scale = 1;

  // Open Lightbox
  portfolioItems.forEach(item => {
    item.addEventListener("click", () => {
      const imgSrc = item.getAttribute("data-img");

      lightboxImg.src = imgSrc;
      downloadBtn.href = imgSrc;

      scale = 1;
      lightboxImg.style.transform = `scale(${scale})`;

      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  // Close Lightbox
  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
    scale = 1;
  }

  closeBtn.addEventListener("click", closeLightbox);

  // Click outside image closes lightbox
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // ESC key close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }
  });

  // Zoom In
  zoomInBtn.addEventListener("click", () => {
    scale += 0.2;
    if (scale > 3) scale = 3;
    lightboxImg.style.transform = `scale(${scale})`;
  });

  // Zoom Out
  zoomOutBtn.addEventListener("click", () => {
    scale -= 0.2;
    if (scale < 1) scale = 1;
    lightboxImg.style.transform = `scale(${scale})`;
  });
});
