// Mobile Navbar Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

// Animate Skills on Scroll
const skills = document.querySelectorAll('.skill-fill');

window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight / 5 * 4;

    skills.forEach(skill => {
        const skillTop = skill.getBoundingClientRect().top;

        if(skillTop < triggerBottom){
            skill.style.width = skill.getAttribute('style').split('width: ')[1];
        } else {
            skill.style.width = '0';
        }
    });
});

// Contact Form Submission (basic frontend demo)
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will reach you soon.');
    form.reset();
});