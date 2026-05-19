// js/main.js

// Mobile navigation toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

if (mobileMenuButton && mobileMenu) {
  mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Close mobile menu when clicking a link
if (mobileMenu) {
  mobileMenu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      mobileMenu.classList.add('hidden');
    }
  });
}

// Simple testimonial carousel (auto-scroll)
const testimonialContainer = document.querySelector('.snap-x');
if (testimonialContainer) {
  let scrollAmount = 0;
  const scrollStep = testimonialContainer.offsetWidth * 0.8; // scroll 80% of container width
  setInterval(() => {
    scrollAmount += scrollStep;
    if (scrollAmount >= testimonialContainer.scrollWidth) {
      scrollAmount = 0;
    }
    testimonialContainer.scrollTo({ left: scrollAmount, behavior: 'smooth' });
  }, 5000); // every 5 seconds
}
