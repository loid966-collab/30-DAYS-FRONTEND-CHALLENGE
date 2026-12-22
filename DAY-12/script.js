document.addEventListener("DOMContentLoaded", () => {
  // 1. Highlight the active page link in the navbar
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar a").forEach((link) => {
    const linkPage = link.getAttribute("href").split("/").pop();
    if (linkPage === currentPage) {
      link.style.color = "#38bdf8";
      link.style.borderBottomColor = "#ffffff";
    }
  });

  // 2. Smooth scroll & show/hide Back-to-Top button
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    backToTop.style.display = "none";

    window.addEventListener("scroll", () => {
      backToTop.style.display = window.scrollY > 300 ? "inline-block" : "none";
    });

    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. Work Gallery Lightbox (runs on index.html when an image is clicked)
  const galleryImages = document.querySelectorAll(".gallery img");
  if (galleryImages.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    Object.assign(lightbox.style, {
      position: "fixed",
      inset: "0",
      backgroundColor: "rgba(15, 23, 42, 0.9)",
      display: "none",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      padding: "20px",
      zIndex: "1000",
      cursor: "pointer"
    });

    const lightboxImg = document.createElement("img");
    Object.assign(lightboxImg.style, {
      maxWidth: "90%",
      maxHeight: "80vh",
      borderRadius: "8px",
      border: "2px solid #38bdf8",
      boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
    });

    const lightboxCaption = document.createElement("p");
    Object.assign(lightboxCaption.style, {
      color: "#ffffff",
      marginTop: "12px",
      fontSize: "1rem",
      textAlign: "center"
    });

    lightbox.append(lightboxImg, lightboxCaption);
    document.body.appendChild(lightbox);

    galleryImages.forEach((img) => {
      img.style.cursor = "pointer";
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxCaption.textContent = img.alt;
        lightbox.style.display = "flex";
      });
    });

    lightbox.addEventListener("click", () => {
      lightbox.style.display = "none";
    });
  }

  // 4. Contact Form Confirmation (runs on contact.html)
  const contactForm = document.querySelector("#contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      const name = document.getElementById("full-name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        e.preventDefault();
        alert("Please fill in all required fields before sending.");
        return;
      }

      alert(`Thank you, ${name}! Your email app will now open to send your message.`);
    });
  }
});
