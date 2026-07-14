
// ================= PRELOADER =================
window.addEventListener("load", function () {
    var preloader = document.getElementById("preloader");
    if (preloader) {
        setTimeout(function () {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
        }, 2500);
    }
});


// ================= HEADER SCROLL EFFECT =================
var header = document.querySelector("header");

if (header) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            header.style.background = "rgba(34, 213, 229, 0.797)";
            header.style.backdropFilter = "blur(10px)";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.2)";
        } else {
            header.style.background = "transparent";
            header.style.boxShadow = "none";
        }
    });
}


// ================= HERO IMAGE SLIDESHOW =================
var hero = document.querySelector(".hero");

if (hero) {
    var images = [
        "beech-1.png",
        "beach-2.png",
        "beach-3.png"
    ];

    var current = 0;

    function changeHero() {
        current++;
        if (current >= images.length) {
            current = 0;
        }
        hero.style.background =
            "url('" + images[current] + "') center/cover no-repeat";
    }

    setInterval(changeHero, 5000);
}


// ================= COUNTER ANIMATION =================
var counters = document.querySelectorAll(".why-grid h3");

if (counters.length > 0) {
    function animateCounter(counter) {
        var target = counter.innerText;
        var number = parseInt(target.replace(/\D/g, ""));
        var suffix = target.replace(/[0-9]/g, "");
        var count = 0;
        var speed = number / 100;

        var update = function () {
            if (count < number) {
                count += speed;
                counter.innerText = Math.ceil(count) + suffix;
                requestAnimationFrame(update);
            } else {
                counter.innerText = target;
            }
        };

        update();
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
        observer.observe(counter);
    });
}


// ================= HAMBURGER MENU =================
var hamburger = document.getElementById("hamburger");
var navMenu = document.querySelector("nav ul");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });
}


// ================= SMOOTH SCROLL FOR ANCHOR LINKS =================
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
        var href = this.getAttribute("href");
        if (href !== "#") {
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});


// ================= SCROLL TO TOP BUTTON =================
var topBtn = document.createElement("button");

topBtn.innerHTML = "&#8593;";
topBtn.id = "topBtn";
document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#2F8F83";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ================= CARD HOVER EFFECTS =================
var cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
    card.addEventListener("mouseenter", function () {
        card.style.transform = "translateY(-10px) scale(1.03)";
        card.style.transition = ".3s";
    });

    card.addEventListener("mouseleave", function () {
        card.style.transform = "translateY(0)";
    });
});


// ================= SECTION FADE-IN ON SCROLL =================
var sections = document.querySelectorAll("section");

if (sections.length > 0) {
    var fadeObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach(function (section) {
        section.style.opacity = "0";
        section.style.transform = "translateY(60px)";
        section.style.transition = ".8s";
        fadeObserver.observe(section);
    });
}


// ================= BOOKING FORM HANDLER =================
var bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var name = this.querySelector('input[type="text"]').value;
        var email = this.querySelector('input[type="email"]').value;

        if (name && email) {
            alert("Thank you, " + name + "! Your booking request has been submitted successfully. We will contact you at " + email + " shortly.");
            this.reset();
        } else {
            alert("Please fill in all required fields.");
        }
    });
}


// ================= SEARCH BUTTON HANDLER =================
var searchBtn = document.getElementById("searchBtn");

if (searchBtn) {
    searchBtn.addEventListener("click", function () {
        var searchBox = document.getElementById("heroSearch");
        var inputs = searchBox.querySelectorAll("input");
        var destination = inputs[0].value;

        if (destination) {
            alert("Searching for trips to: " + destination + ". We will show you the best packages soon!");
        } else {
            alert("Please enter a destination to search.");
        }
    });
}


// ================= NEWSLETTER HANDLER =================
var newsletterBtns = document.querySelectorAll(".newsletter button");

newsletterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        var newsletter = this.closest(".newsletter");
        var emailInput = newsletter.querySelector('input[type="email"]');
        var email = emailInput.value;

        if (email && email.includes("@")) {
            alert("Thank you! You have subscribed with: " + email);
            emailInput.value = "";
        } else {
            alert("Please enter a valid email address.");
        }
    });
});
