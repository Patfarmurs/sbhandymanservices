// Initialize Lucide Icons
lucide.createIcons();


// ===============================
// REVEAL ANIMATION
// ===============================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.1,
  }
);

document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});


// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
  });
}

if (closeBtn && mobileMenu) {
  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
}

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});


// ===============================
// AJAX CONTACT FORM
// ===============================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

  contactForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const submitBtn = contactForm.querySelector("button");

    submitBtn.innerText = "SENDING...";
    submitBtn.disabled = true;

    try {

      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {

        contactForm.reset();

        contactForm.classList.add("hidden");

        const successMsg = document.getElementById("success-msg");

        if (successMsg) {
          successMsg.classList.remove("hidden");
        }

      } else {

        alert("Something went wrong. Please try again.");

        submitBtn.disabled = false;
        submitBtn.innerText = "SEND MESSAGE";

      }

    } catch (error) {

      alert("Submission failed. Please check your internet connection.");

      submitBtn.disabled = false;
      submitBtn.innerText = "SEND MESSAGE";

      console.error(error);

    }

  });

}