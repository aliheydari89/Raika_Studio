/*=================================
        RAIKA STUDIO
=================================*/

//==============================
// Navbar Scroll Effect
//==============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "#0f0f0f";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.4)";

    } else {

        header.style.background = "rgba(0,0,0,.75)";
        header.style.boxShadow = "none";

    }

});

//==============================
// Active Menu
//==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

//==============================
// Reveal Animation
//==============================

const revealElements = document.querySelectorAll(".card,.box,h2,p");

function reveal() {

    revealElements.forEach(item => {

        const windowHeight = window.innerHeight;
        const top = item.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0px)";

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

//==============================
// Hero Typing Effect
//==============================

const title = document.querySelector(".hero h1");

const text = "طراحی که برند می‌سازد.";

let index = 0;

title.innerHTML = "";

function typing() {

    if (index < text.length) {

        title.innerHTML += text.charAt(index);

        index++;

        setTimeout(typing, 100);

    }

}

typing();

//==============================
// Back To Top Button
//==============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.left = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#D4AF37";
topBtn.style.color = "#111";
topBtn.style.border = "none";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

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

//==============================
// Card Hover Animation
//==============================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", () => {

        card.style.transform = "translateY(-10px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

//==============================
// Portfolio Animation
//==============================

const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {

    box.addEventListener("mouseenter", () => {

        box.style.transform = "scale(1.05) rotate(1deg)";

    });

    box.addEventListener("mouseleave", () => {

        box.style.transform = "scale(1)";

    });

});

console.log("RAIKA STUDIO Loaded");