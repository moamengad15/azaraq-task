document.addEventListener("DOMContentLoaded", function() {

  // ======= Hamburger menu toggle =======
  const hamburger = document.getElementById("hamburger");
  const mainNav = document.getElementById("mainNav");

  if(hamburger && mainNav){
    hamburger.addEventListener("click", () => {
      if (mainNav.classList.contains("hidden")) {
        mainNav.classList.remove("hidden");
        setTimeout(() => {
          mainNav.style.maxHeight = mainNav.scrollHeight + "px";
        }, 10);
      } else {
        mainNav.style.maxHeight = "0px";
        mainNav.addEventListener("transitionend", () => {
          mainNav.classList.add("hidden");
        }, { once: true });
      }
    });
  }

  // ======= FAQ Accordion =======
  const faqs = document.querySelectorAll(".flex.justify-between.items-center.cursor-pointer");

  if(faqs.length > 0){
    faqs.forEach(faq => {
      faq.addEventListener("click", () => {
        const plus = faq.querySelector("span:last-child");
        const answer = faq.nextElementSibling;

        if(faq.classList.contains("active")) {
          faq.classList.remove("active");
          plus.textContent = "+";
          if(answer) answer.style.maxHeight = null;
        } else {
          // Close all others
          faqs.forEach(f => {
            f.classList.remove("active");
            f.querySelector("span:last-child").textContent = "+";
            if(f.nextElementSibling) f.nextElementSibling.style.maxHeight = null;
          });
          // Open this one
          faq.classList.add("active");
          plus.textContent = "-";
          if(answer) answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    });
  }

});
