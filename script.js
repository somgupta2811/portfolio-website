/* ==========================
   TYPING ANIMATION
========================== */

const typingElement = document.querySelector(".typing");

const professions = [
    "Frontend Developer",
    "Web Developer",
    "AI Enthusiast",
    "Machine Learning Learner",
    "UI/UX Designer",
    "CSE Student"
];

let professionIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord =
        professions[professionIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            professionIndex++;

            if (professionIndex >= professions.length) {
                professionIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        isDeleting ? 50 : 100
    );
}

typeEffect();

/* ==========================
   DARK MODE TOGGLE
========================== */

const themeButton =
    document.querySelector(".theme-toggle");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icon =
        themeButton.querySelector("i");

    if (
        document.body.classList.contains("light")
    ) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem(
            "theme",
            "light"
        );

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem(
            "theme",
            "dark"
        );
    }
});

/* ==========================
   LOAD SAVED THEME
========================== */

window.addEventListener("load", () => {

    const savedTheme =
        localStorage.getItem("theme");

    if (savedTheme === "light") {

        document.body.classList.add("light");

        const icon =
            document.querySelector(
                ".theme-toggle i"
            );

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
});

/* ==========================
   SCROLL REVEAL ANIMATION
========================== */

const revealElements =
    document.querySelectorAll(
        "section, .project-card, .timeline-item"
    );

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight =
            window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (
            elementTop <
            windowHeight - revealPoint
        ) {

            element.classList.add("show");

        } else {

            element.classList.remove("show");
        }
    });
}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

/* ==========================
   ADD HIDDEN CLASS
========================== */

document
    .querySelectorAll(
        "section, .project-card, .timeline-item"
    )
    .forEach((element) => {

        element.classList.add("hidden");
    });

/* ==========================
   ACTIVE NAV LINK
========================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >=
            sectionTop - 150
        ) {

            currentSection =
                section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");
        }
    });
});

/* ==========================
   BACK TO TOP BUTTON
========================== */

const topButton =
    document.createElement("button");

topButton.innerHTML =
    '<i class="fas fa-arrow-up"></i>';

topButton.classList.add("top-btn");

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.right = "25px";
topButton.style.bottom = "25px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.cursor = "pointer";
topButton.style.zIndex = "999";
topButton.style.display = "none";
topButton.style.fontSize = "18px";
topButton.style.color = "#fff";
topButton.style.background =
    "linear-gradient(135deg,#00d4ff,#7b2ff7)";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ==========================
   SMOOTH NAVIGATION
========================== */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        );
    });

/* ==========================
   PAGE LOADER EFFECT
========================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity 1s ease";

        document.body.style.opacity = "1";

    }, 100);
});

/* ==========================
   CONSOLE MESSAGE
========================== */

console.log(
    "Portfolio Developed by Somesh Gupta"
);