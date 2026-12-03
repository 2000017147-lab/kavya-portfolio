
// Mobile Navigation
var menuToggle = document.getElementById("menu-toggle");
var navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

// Changing Text Animation
var roles = [
    "Aspiring Developer",
    "AI Enthusiast",
    "Creative Thinker",
    "Lifelong Learner"
];

var roleIndex = 0;

setInterval(function() {
    roleIndex++;

    if (roleIndex >= roles.length) {
        roleIndex = 0;
    }

    document.getElementById("changing-role").innerHTML = roles[roleIndex];

}, 2200);

// Scroll Animation
var items = document.querySelectorAll(".reveal");

var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

items.forEach(function(item) {
    observer.observe(item);
});

// Navigation Highlight
var sections = document.querySelectorAll("main section");
var links = document.querySelectorAll(".nav-link");

var sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            links.forEach(function(link) {
                link.classList.remove("active");

                if (link.getAttribute("href") == "#" + entry.target.id) {
                    link.classList.add("active");
                }
            });
        }
    });
});

sections.forEach(function(section) {
    sectionObserver.observe(section);
});

// Contact Form
var form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    var subject = "Portfolio Message from " + name;

    var body = "Name: " + name +
               "\nEmail: " + email +
               "\nMessage: " + message;

    window.location.href =
        "mailto:kavyapatel3708@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
});

// Current Year
document.getElementById("year").innerHTML =
    new Date().getFullYear();
