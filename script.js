// =========================
// TYPING ANIMATION
// =========================

const typingElement = document.getElementById("typing");

const words = [
    "AI / ML Developer",
    "Python Developer",
    "Machine Learning Enthusiast",
    "Computer Vision Explorer",
    "Generative AI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;
            wordIndex++;

            if (wordIndex === words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        deleting ? 40 : 80
    );
}

typeEffect();


// =========================
// SKILL BAR ANIMATION
// =========================

const skillBars =
    document.querySelectorAll(".skill-progress");

const observer =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    const width =
                        entry.target.dataset.width;

                    entry.target.style.width = width;
                }

            });

        },
        {
            threshold: 0.5
        }
    );


skillBars.forEach(function(bar) {
    observer.observe(bar);
});


// =========================
// MOUSE GLOW
// =========================

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "250px";
glow.style.height = "250px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.zIndex = "-1";

glow.style.background =
    "radial-gradient(circle, rgba(0,245,255,0.08), transparent 70%)";

glow.style.transform =
    "translate(-50%, -50%)";

document.body.appendChild(glow);


document.addEventListener("mousemove", function(event) {

    glow.style.left =
        event.clientX + "px";

    glow.style.top =
        event.clientY + "px";

});


// =========================
// PROJECT CARD TILT
// =========================

const cards =
    document.querySelectorAll(".project-card");


cards.forEach(function(card) {

    card.addEventListener("mousemove", function(event) {

        const rect =
            card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / centerY) * -5;

        const rotateY =
            ((x - centerX) / centerX) * 5;

        card.style.transform =
            `perspective(800px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;
    });


    card.addEventListener("mouseleave", function() {

        card.style.transform =
            "perspective(800px) rotateX(0deg) rotateY(0deg)";
    });

});


// =========================
// MOBILE MENU
// =========================

const menuBtn =
    document.querySelector(".menu-btn");

const navLinks =
    document.querySelector(".nav-links");


if (menuBtn) {

    menuBtn.addEventListener("click", function() {

        if (navLinks.style.display === "flex") {

            navLinks.style.display = "none";

        } else {

            navLinks.style.display = "flex";

            navLinks.style.position = "absolute";
            navLinks.style.top = "75px";
            navLinks.style.left = "0";
            navLinks.style.width = "100%";

            navLinks.style.padding = "30px";

            navLinks.style.flexDirection = "column";

            navLinks.style.background =
                "rgba(5,5,8,0.95)";
        }

    });

}


// =========================
// ACTIVE NAVIGATION
// =========================

const sections =
    document.querySelectorAll("section");

const links =
    document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", function() {

    let current = "";

    sections.forEach(function(section) {

        const sectionTop =
            section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {

            current =
                section.getAttribute("id");
        }

    });


    links.forEach(function(link) {

        link.style.color = "#aaa";

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.style.color = "#00f5ff";
        }

    });

});