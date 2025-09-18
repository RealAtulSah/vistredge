document.addEventListener('DOMContentLoaded', function() {
    
    // --- Mobile Menu Toggle ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Active Nav Link Logic ---
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('header .nav-link');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop() || 'index.html';
        if (linkPage === currentPage) {
            link.classList.add('nav-link-active');
        }
    });

    // --- On-Scroll Animation Logic (UPDATED) ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // UPDATED: Now looks for the new animation classes as well
                    const childrenToAnimate = entry.target.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right, .zoom-in, .fade-in');
                    
                    if (childrenToAnimate.length > 0) {
                        childrenToAnimate.forEach(child => child.classList.add('is-visible'));
                    } else {
                        // If no specific children, animate the container itself (if it has animation classes)
                        if (entry.target.matches('.fade-in-up, .slide-in-left, .slide-in-right, .zoom-in, .fade-in')) {
                           entry.target.classList.add('is-visible');
                        }
                    }
                    
                    // Stop observing the element once it's been animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15 // Trigger when 15% of the element is visible for a better effect
        });

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }

});
