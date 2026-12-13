
const themeButton = document.getElementById("theme-toggle");

// Default theme: Dark Mode
themeButton.innerHTML = "☀️ Light Mode";

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.innerHTML = "🌙 Dark Mode";
    } else {
        themeButton.innerHTML = "☀️ Light Mode";
    }
});

// Typing Animation
const typingText = document.getElementById("typing-text");

const words = [
    "Web Developer",
    "Frontend Developer",
    "Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 70 : 120;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealElements.forEach(function(element) {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// 3D PROJECT CARD EFFECT

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function(card) {
    card.addEventListener("mousemove", function(e) {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", function() {
        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    });
});

/* LOADING SCREEN */

window.addEventListener("load", function() {
    const loader = document.getElementById("loader");

    setTimeout(function() {
        loader.style.opacity = "0";
        loader.style.transition = "opacity 0.5s ease";

        setTimeout(function() {
            loader.style.display = "none";
        }, 500);

    }, 1000);
});

/* SCROLL PROGRESS */

window.addEventListener("scroll", function() {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("scroll-progress").style.width =
        progress + "%";
});
/* BACK TO TOP BUTTON */
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
/* CUSTOM CURSOR MOVEMENT */
const customCursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", function(e) {
    customCursor.style.left = e.clientX + "px";
    customCursor.style.top = e.clientY + "px";
});
/* CURSOR TRAIL EFFECT */
const cursorTrail = document.querySelector(".cursor-trail");

document.addEventListener("mousemove", function(e) {
    cursorTrail.style.left = e.clientX + "px";
    cursorTrail.style.top = e.clientY + "px";
    cursorTrail.style.opacity = "1";
});

document.addEventListener("mouseleave", function() {
    cursorTrail.style.opacity = "0";
});
/* MAGNETIC BUTTON EFFECT */
const magneticButtons = document.querySelectorAll(".btn");

magneticButtons.forEach(function(button) {
    button.addEventListener("mousemove", function(e) {
        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    button.addEventListener("mouseleave", function() {
        button.style.transform = "translate(0, 0)";
    });
});

/* CURSOR HOVER GLOW */

const hoverElements = document.querySelectorAll("a, button, .btn");

hoverElements.forEach(function(element) {
    element.addEventListener("mouseenter", function() {
        customCursor.classList.add("hover");
    });

    element.addEventListener("mouseleave", function() {
        customCursor.classList.remove("hover");
    });
});

/* PRO MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navbarMenu = document.querySelector(".navbar ul");

menuToggle.addEventListener("click", function() {

    navbarMenu.classList.toggle("active");

    const isOpen = navbarMenu.classList.contains("active");

    menuToggle.innerHTML = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

});

navbarMenu.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navbarMenu.classList.remove("active");

        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});
