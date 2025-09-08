// Initialize AOS
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-in-out-cubic'
    });
    
    // Set up navigation
    setupNavigation();
    
    // Set up product filters
    if (document.querySelector('.filter-btn')) {
        setupProductFilters();
    }
    
    // Set up lightbox for gallery
    if (document.querySelector('.gallery-item')) {
        setupLightbox();
    }
    
    // Set up form submissions
    setupForms();
    
    // Set up scroll events
    setupScrollEvents();
    
    // Set up carousel
    if (document.getElementById('main-carousel')) {
        setupCarousel();
    }
});

function setupNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    // Set up mobile menu toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on nav links
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('#nav-menu') && !e.target.closest('#mobile-toggle')) {
                navMenu.classList.remove('active');
            }
        });
    }
}

function setupProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Show/hide products based on filter
            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = 1;
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = 0;
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 500);
                }
            });
        });
    });
}

function setupLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.getElementById('close-lightbox');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').getAttribute('src');
            lightboxImg.setAttribute('src', imgSrc);
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });
    
    closeLightbox.addEventListener('click', function() {
        lightbox.classList.remove('open');
        document.body.style.overflow = 'auto';
    });
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    });
}

function setupForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will contact you soon.');
            this.reset();
        });
    });
}

function setupScrollEvents() {
    // Sticky Header
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Simple animation on scroll for elements without AOS
    function animateOnScroll() {
        const elements = document.querySelectorAll('.service-card, .testimonial-item, .product-card, .team-member');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = 1;
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize elements for animation
    document.querySelectorAll('.service-card, .testimonial-item, .product-card, .team-member').forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    // Initial check on page load
    animateOnScroll();
}

function setupCarousel() {
    const carousel = document.getElementById('main-carousel');
    if (!carousel) return;
    
    const items = carousel.querySelectorAll('.carousel-item');
    const indicators = carousel.querySelectorAll('.carousel-indicator');
    const prevBtn = carousel.querySelector('.carousel-control.prev');
    const nextBtn = carousel.querySelector('.carousel-control.next');
    
    let currentIndex = 0;
    let interval = null;
    
    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        items.forEach(item => item.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Show the selected slide
        items[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentIndex = index;
    }
    
    // Function to show next slide
    function nextSlide() {
        let nextIndex = (currentIndex + 1) % items.length;
        showSlide(nextIndex);
    }
    
    // Function to start auto-scrolling
    function startAutoScroll() {
        interval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }
    
    // Function to stop auto-scrolling
    function stopAutoScroll() {
        clearInterval(interval);
    }
    
    // Set up event listeners for manual navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopAutoScroll();
            let prevIndex = (currentIndex - 1 + items.length) % items.length;
            showSlide(prevIndex);
            startAutoScroll();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopAutoScroll();
            nextSlide();
            startAutoScroll();
        });
    }
    
    // Set up event listeners for indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            stopAutoScroll();
            showSlide(index);
            startAutoScroll();
        });
    });
    
    // Pause auto-scroll when user hovers over carousel
    carousel.addEventListener('mouseenter', stopAutoScroll);
    carousel.addEventListener('mouseleave', startAutoScroll);
    
    // Start auto-scrolling initially
    startAutoScroll();
}