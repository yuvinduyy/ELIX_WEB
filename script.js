document.addEventListener("DOMContentLoaded", () => {
    // Add scroll-triggered animations
    const fadeInElements = document.querySelectorAll(".fact, .member, .footer-container div");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = "fadeIn 1.5s ease-in-out forwards";
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );

    fadeInElements.forEach((el) => {
        el.style.opacity = "0";
        observer.observe(el);
    });

    // Button interactivity
    const exploreBtn = document.querySelector(".explore-btn");
    exploreBtn.addEventListener("click", () => {
        window.location.href = "#about"; // Scroll to the about section
    });

    // Fun-facts hover animations
    const facts = document.querySelectorAll(".fact");
    facts.forEach((fact) => {
        fact.addEventListener("mouseenter", () => {
            fact.style.transform = "scale(1.1)";
        });
        fact.addEventListener("mouseleave", () => {
            fact.style.transform = "scale(1)";
        });
    });

    // Nav hover effect
    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach((link) => {
        link.addEventListener("mouseover", () => {
            link.style.color = "#ffae00";
        });
        link.addEventListener("mouseout", () => {
            link.style.color = "#fff";
        });
    });
});









// JavaScript to handle the button click
document.getElementById('explore-btn').addEventListener('click', function() {
  // Scroll to the Members Division
  document.getElementById('membes').scrollIntoView({
    behavior: 'smooth' // Smooth scrolling
  });
});