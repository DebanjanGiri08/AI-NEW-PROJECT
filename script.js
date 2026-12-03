
// ===================================
// AGRITECH AI - JAVASCRIPT
// ===================================

// Mobile navigation menu

function toggleMenu() {

    const navbar = document.getElementById("navbar");

    if (navbar) {
        navbar.classList.toggle("show");
    }
}


// Close mobile menu after clicking a link

document.addEventListener("DOMContentLoaded", function() {

    const navbar = document.getElementById("navbar");

    if (navbar) {

        const links = navbar.querySelectorAll("a");

        links.forEach(function(link) {

            link.addEventListener("click", function() {

                navbar.classList.remove("show");

            });

        });

    }

});
