// Welcome message
console.log("Welcome to Kayalvizhi's Portfolio!");


// Navigation click effect
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", function() {

        console.log("Opening " + this.textContent);

    });

});


// Reveal sections when scrolling
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

sections.forEach(section => {

    observer.observe(section);

});
