// Typing Animation
var typed = new Typed("#element", {
    strings: [
        "Frontend Developer",
        "Python Programmer",
        "UI/UX Designer",
        "Computer Engineering Student"
    ],
    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 1000,
    loop: true
});

// Download Resume Button
const downloadBtn = document.querySelector(".buttons button:first-child");

downloadBtn.addEventListener("click", function () {
    window.open("resume.pdf", "_blank");
});

// Contact Button
const contactBtn = document.querySelector(".buttons button:last-child");

contactBtn.addEventListener("click", function () {
    window.location.href = "#contact";
});