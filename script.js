
/* =========================
   TYPING EFFECT
========================= */

const words = [
    "Web Developer",
    "Game Developer",
    "UI/UX Designer",
    "PPLG Student"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let currentChar = "";

function typeEffect() {

    if (wordIndex < words.length) {

        currentWord = words[wordIndex];

        currentChar = currentWord.slice(0, ++charIndex);

        document.getElementById("typing").textContent = currentChar;

        if (currentChar.length === currentWord.length) {

            setTimeout(() => {

                charIndex = 0;
                wordIndex++;

                if (wordIndex === words.length) {
                    wordIndex = 0;
                }

            }, 1500);
        }
    }

    setTimeout(typeEffect, 150);
}

typeEffect();


/* =========================
   SKILL CARD
========================= */

const skillCards =
document.querySelectorAll(".skill-card");

skillCards.forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("active");

    });

});


/* =========================
   PROJECT MODAL
========================= */

function openProject(image, title, description) {

    document.getElementById("projectModal")
        .style.display = "block";

    document.getElementById("modalImage").src = image;

    document.getElementById("modalTitle")
        .innerText = title;

    document.getElementById("modalDescription")
        .innerText = description;
}

function closeModal() {

    document.getElementById("projectModal")
        .style.display = "none";
}

window.onclick = function(event) {

    const modal =
        document.getElementById("projectModal");

    if (event.target === modal) {

        modal.style.display = "none";
    }
};


/* =========================
   SCROLL REVEAL
========================= */

const reveals =
document.querySelectorAll(
    ".bio-card, .skill-card, .timeline-item, .achievement-card, .project-card, .contact-card"
);

function revealOnScroll() {

    reveals.forEach(item => {

        const windowHeight =
            window.innerHeight;

        const revealTop =
            item.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            item.classList.add("show");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn =
document.createElement("button");

topBtn.innerHTML =
"↑";

topBtn.id =
"topBtn";

document.body.appendChild(topBtn);

topBtn.style.position =
"fixed";

topBtn.style.bottom =
"20px";

topBtn.style.right =
"20px";

topBtn.style.width =
"50px";

topBtn.style.height =
"50px";

topBtn.style.border =
"none";

topBtn.style.borderRadius =
"50%";

topBtn.style.background =
"#ff8dc7";

topBtn.style.color =
"white";

topBtn.style.fontSize =
"22px";

topBtn.style.cursor =
"pointer";

topBtn.style.display =
"none";

topBtn.style.zIndex =
"999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =========================
   ACTIVE NAVBAR
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >=
            sectionTop - 200
        ) {
            current =
                section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================
   PRELOADER (OPSIONAL)
========================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});