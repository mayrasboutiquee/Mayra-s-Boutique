// ============================================
// Mayra's Boutique & Fajas - JavaScript
// ============================================

// Preloader
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('loaded');
    }, 1800);
});

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top button
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Back to top
document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Hero Slideshow
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, 6000);

// Floating Particles
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#D4AF37', '#D4728C', '#E8C84A', '#E08BA3', '#ffffff'];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = (Math.random() * 3 + 1) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}
createParticles();

// Show/hide shipping fields based on delivery method
const shipRadio = document.getElementById('shipRadio');
const pickupRadio = document.getElementById('pickupRadio');
const shippingFields = document.getElementById('shippingFields');

function toggleShippingFields() {
    if (pickupRadio.checked) {
        shippingFields.style.display = 'none';
        shippingFields.querySelectorAll('input').forEach(input => {
            input.removeAttribute('required');
        });
    } else {
        shippingFields.style.display = 'block';
        document.getElementById('address').setAttribute('required', '');
        document.getElementById('city').setAttribute('required', '');
        document.getElementById('state').setAttribute('required', '');
        document.getElementById('zip').setAttribute('required', '');
    }
}

shipRadio.addEventListener('change', toggleShippingFields);
pickupRadio.addEventListener('change', toggleShippingFields);

// Show/hide size field based on product category
const categorySelect = document.getElementById('category');
const sizeGroup = document.getElementById('sizeGroup');

categorySelect.addEventListener('change', () => {
    const val = categorySelect.value;
    if (val === 'Dresses' || val === 'Fajas' || val === 'Multiple Items') {
        sizeGroup.style.display = 'block';
    } else {
        sizeGroup.style.display = 'none';
    }
});

// File upload preview
const fileInput = document.getElementById('referenceImage');
const filePreview = document.getElementById('filePreview');
const previewImg = document.getElementById('previewImg');
const fileRemove = document.getElementById('fileRemove');
const fileUploadContent = document.querySelector('.file-upload-content');

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            previewImg.src = event.target.result;
            filePreview.style.display = 'inline-block';
            fileUploadContent.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});

fileRemove.addEventListener('click', () => {
    fileInput.value = '';
    filePreview.style.display = 'none';
    fileUploadContent.style.display = 'flex';
});

// Form submission handling
const orderForm = document.getElementById('orderForm');
const formSuccess = document.getElementById('formSuccess');

orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = orderForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;

    try {
        const formData = new FormData(orderForm);
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            orderForm.style.display = 'none';
            formSuccess.style.display = 'block';
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        alert('There was an issue submitting your order. Please call us at 480-669-2921 to place your order.');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 75;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .category-card, .form-section, .about-content, .cta-content, .stat').forEach(el => {
    el.classList.add('animate-target');
    observer.observe(el);
});

// Add animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .animate-target {
        opacity: 0;
        transform: translateY(25px);
        transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);
