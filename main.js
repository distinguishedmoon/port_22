// scroll-triggered reveal for .slide-in elements
// nothing fancy, just a simple intersection observer

const reveals = document.querySelectorAll('.slide-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});

reveals.forEach(el => observer.observe(el));

// stagger the delay for cards within a grid
// so they don't all pop in at the same time
document.querySelectorAll('.about-grid .about-card, .comm-grid .comm-card, .gallery-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 80}ms`;
});