// preloader hide after load
window.addEventListener("load", function() {
    setTimeout(function() {
        var preloader = document.getElementById("preloader");
        if (preloader) {
            preloader.style.display = "none";
        }
    }, 2500);
});

// header background change on scroll
var header = document.querySelector("header");
window.addEventListener("scroll", function() {
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }
});

// hero slideshow
var hero = document.querySelector(".hero");
if (hero) {
    var slides = ["beech-1.png", "beach-2.png", "beach-3.png"];
    var slideIndex = 0;

    setInterval(function() {
        slideIndex++;
        if (slideIndex >= slides.length) {
            slideIndex = 0;
        }
        hero.style.background = "url('" + slides[slideIndex] + "') center/cover no-repeat";
    }, 5000);
}

// hamburger menu toggle
var hamburger = document.getElementById("hamburger");
var navMenu = document.querySelector("nav ul");

if (hamburger) {
    hamburger.addEventListener("click", function() {
        navMenu.classList.toggle("active");
        hamburger.classList.toggle("active");
    });

    // close menu when link clicked
    var navLinks = navMenu.querySelectorAll("a");
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", function() {
            navMenu.classList.remove("active");
            hamburger.classList.remove("active");
        });
    }

    // mobile dropdown toggle
    var dropdowns = navMenu.querySelectorAll("li.dropdown");
    for (var d = 0; d < dropdowns.length; d++) {
        (function(dd) {
            var trigger = dd.querySelector("a");
            if (trigger) {
                trigger.addEventListener("click", function(e) {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        dd.classList.toggle("active");
                    }
                });
            }
        })(dropdowns[d]);
    }
}

// booking form validation
var bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(e) {
        e.preventDefault();

        var name = document.getElementById("bookName");
        var email = document.getElementById("bookEmail");
        var phone = document.getElementById("bookPhone");
        var pkg = document.getElementById("bookPkg");
        var date = document.getElementById("bookDate");
        var travelers = document.getElementById("bookTravelers");
        var msg = document.getElementById("bookMsg");
        var valid = true;

        // reset all errors
        var allErrors = bookingForm.querySelectorAll(".error-msg");
        var allFields = bookingForm.querySelectorAll("input, select, textarea");
        for (var i = 0; i < allErrors.length; i++) {
            allErrors[i].classList.remove("visible");
        }
        for (var j = 0; j < allFields.length; j++) {
            allFields[j].classList.remove("error");
        }

        function showError(field, errorSpan) {
            field.classList.add("error");
            errorSpan.classList.add("visible");
            valid = false;
        }

        // check name
        if (name && name.value.trim().length < 2) {
            showError(name, name.nextElementSibling);
        }

        // check email format
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailPattern.test(email.value.trim())) {
            showError(email, email.nextElementSibling);
        }

        // check phone
        if (phone && phone.value.replace(/\D/g, "").length < 7) {
            showError(phone, phone.nextElementSibling);
        }

        // check package
        if (pkg && pkg.value === "") {
            showError(pkg, pkg.nextElementSibling);
        }

        // check date
        if (date && date.value === "") {
            showError(date, date.nextElementSibling);
        } else if (date && date.value) {
            var selectedDate = new Date(date.value);
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                showError(date, date.nextElementSibling);
            }
        }

        // check travelers
        var travelersVal = parseInt(travelers.value);
        if (isNaN(travelersVal) || travelersVal < 1 || travelersVal > 50) {
            showError(travelers, travelers.nextElementSibling);
        }

        // check message
        if (msg && msg.value.trim().length === 0) {
            showError(msg, msg.nextElementSibling);
        }

        if (valid) {
            alert("Thank you! Your booking request has been submitted. We will contact you shortly.");
            bookingForm.reset();
        }
    });

    // clear error when user types
    var formInputs = bookingForm.querySelectorAll("input, select, textarea");
    for (var k = 0; k < formInputs.length; k++) {
        formInputs[k].addEventListener("input", function() {
            this.classList.remove("error");
            var errSpan = this.nextElementSibling;
            if (errSpan && errSpan.classList.contains("error-msg")) {
                errSpan.classList.remove("visible");
            }
        });
    }
}

// search button
var searchBtn = document.getElementById("searchBtn");
if (searchBtn) {
    searchBtn.addEventListener("click", function() {
        var searchBox = document.getElementById("heroSearch");
        if (!searchBox) return;
        var input = searchBox.querySelector("input");
        if (!input) return;
        var dest = input.value.trim();
        if (dest) {
            alert("Searching for trips to: " + dest);
        } else {
            alert("Please enter a destination to search.");
        }
    });
}

// newsletter subscribe
var nlBtns = document.querySelectorAll(".newsletter button");
for (var n = 0; n < nlBtns.length; n++) {
    nlBtns[n].addEventListener("click", function() {
        var emailInput = this.previousElementSibling;
        var email = emailInput.value.trim();

        // remove old error
        emailInput.classList.remove("error");
        var oldErr = emailInput.nextElementSibling;
        if (oldErr && oldErr.classList.contains("error-msg")) {
            oldErr.classList.remove("visible");
        }

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "" || !emailPattern.test(email)) {
            emailInput.classList.add("error");
            if (!oldErr || !oldErr.classList.contains("error-msg")) {
                var errSpan = document.createElement("span");
                errSpan.className = "error-msg";
                errSpan.textContent = "Please enter a valid email";
                emailInput.parentNode.insertBefore(errSpan, emailInput.nextSibling);
                oldErr = errSpan;
            }
            oldErr.classList.add("visible");
            return;
        }

        alert("Thank you! You have subscribed with: " + email);
        emailInput.value = "";
    });
}
