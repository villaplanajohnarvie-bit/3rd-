const GIRLFRIEND_NAME = "Ashley";
const MONTHSARY = "05/16/2026";


const loginForm = document.getElementById("loginForm");

const loginPage = document.getElementById("loginPage");

const mainPage = document.getElementById("mainPage");

const errorMessage = document.getElementById("error");

const backToTopButton = document.getElementById("backToTopBtn");

backToTopButton.classList.remove("visible");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();


    if (
    username.toLowerCase() ===
    GIRLFRIEND_NAME.toLowerCase()

    &&

    password === MONTHSARY
) {

    const welcomeMessage =
        document.getElementById("welcomeMessage");


    /* Fade out login */

    loginPage.classList.add("login-fade-out");


    /* Show welcome message */

    setTimeout(function() {

        welcomeMessage.classList.add("active");

    }, 500);


    /* Hide login and prepare main page */

    setTimeout(function() {

        loginPage.style.display = "none";

        mainPage.style.display = "block";

    }, 1200);


    /* Enter main website */

    setTimeout(function() {

        welcomeMessage.classList.remove("active");

        mainPage.classList.add("show-main");

        document.body.style.overflow = "";

    }, 2200);

}

    else {

        errorMessage.textContent =
            "Hmm... try again, love ❤️";

        errorMessage.style.color = "#d94c7d";

    }

});

function openPhoto(image, caption) {

    const modal =
        document.getElementById("photoModal");

    const modalImage =
        document.getElementById("modalImage");

    const modalCaption =
        document.getElementById("modalCaption");


    modalImage.src = image;

    modalCaption.textContent = caption;


    modal.style.display = "flex";
}


function closePhoto() {

    const modal =
        document.getElementById("photoModal");

    modal.style.display = "none";
}

document
    .getElementById("photoModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closePhoto();
        }

    });

    function cakeMessage() {

    const text =
        document.getElementById("cakeText");

    text.textContent =
        "My wish is to have more monthsaries with you. 🎂❤️";

}

function openLetter() {

    const envelope =
        document.querySelector(".envelope");

    const modal =
        document.getElementById("letterModal");


    envelope.classList.add("opening");


    setTimeout(function() {

        modal.style.display = "flex";

        document.body.style.overflow = "hidden";

    }, 800);

}


function closeLetter() {

    const modal =
        document.getElementById("letterModal");

    modal.style.display = "none";

    document.body.style.overflow = "";
}

/* =========================
   BOUQUET
========================= */

function openBouquet() {

    const modal =
        document.getElementById("bouquetModal");

    modal.style.display = "flex";

    document.body.style.overflow = "hidden";
}


function closeBouquet() {

    const modal =
        document.getElementById("bouquetModal");

    modal.style.display = "none";

    document.body.style.overflow = "";
}

/* =========================
   CAKE
========================= */
function openCake() {

    const modal =
        document.getElementById("cakeModal");

    modal.style.display = "flex";

    document.body.style.overflow = "hidden";
}


function closeCake() {

    const modal =
        document.getElementById("cakeModal");

    modal.style.display = "none";

    document.body.style.overflow = "";
}

function blowCandle() {

    const candle =
        document.getElementById("bigCandle");

    const message =
        document.getElementById("cakeMessage");


    candle.textContent = "💨";


    message.textContent =
        "Wish granted! I wish for an eternally happy life with you. 🎂❤️";


    message.style.animation =
        "cakeMessageAppear 0.6s ease";
}

/* =========================
   SCROLL PROGRESS
========================= */

const scrollProgress =
    document.getElementById("scrollProgress");


window.addEventListener("scroll", function() {

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollPercentage =
        (scrollTop / documentHeight) * 100;

    scrollProgress.style.width =
        scrollPercentage + "%";

});

/* =========================
   SECTION REVEAL
========================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(function(element) {

    revealObserver.observe(element);

});