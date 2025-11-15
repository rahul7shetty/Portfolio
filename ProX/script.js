/* ===== Profile Photo Setup ===== */
// Set your profile photo URL or local file path here
// Option 1: Local file (save your image as 'profile-photo.jpg' in the project folder)
// Option 2: Google Drive image URL (convert to direct link format)
// Option 3: Any other image hosting URL
const PROFILE_PHOTO_URL = 'r-photo.jpg'; // Image file in project folder

document.addEventListener('DOMContentLoaded', () => {
    const profilePhoto = document.getElementById('profile-photo');
    const profilePlaceholder = document.getElementById('profile-placeholder');
    
    if (profilePhoto && PROFILE_PHOTO_URL) {
        profilePhoto.src = PROFILE_PHOTO_URL;
        
        profilePhoto.onload = function() {
            // Image loaded successfully
            profilePhoto.style.display = 'block';
            if (profilePlaceholder) {
                profilePlaceholder.style.display = 'none';
            }
        };
        
        profilePhoto.onerror = function() {
            // Image failed to load, show placeholder
            profilePhoto.style.display = 'none';
            if (profilePlaceholder) {
                profilePlaceholder.style.display = 'flex';
            }
        };
    }
});

/* ===== Mobile Menu Toggle ===== */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Show Menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Hide Menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Close menu when clicking on nav links
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

/* ===== Active Link on Scroll ===== */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active-link');
        } else {
            navLink?.classList.remove('active-link');
        }
    });
}

window.addEventListener('scroll', scrollActive);

/* ===== Header Scroll Effect ===== */
function scrollHeader() {
    const header = document.getElementById('header');
    if (window.scrollY >= 80) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}

window.addEventListener('scroll', scrollHeader);

/* ===== Scroll to Top Button ===== */
function scrollTop() {
    const scrollTop = document.getElementById('scroll-top');
    if (window.scrollY >= 560) {
        scrollTop.classList.add('show-scroll');
    } else {
        scrollTop.classList.remove('show-scroll');
    }
}

window.addEventListener('scroll', scrollTop);

// Smooth scroll to top when button is clicked
const scrollTopBtn = document.getElementById('scroll-top');
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ===== Smooth Scroll for Navigation Links ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ===== Scroll Reveal Animation ===== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.experience__item, .education__item, .projects__card, .certifications__card, .skills__item, .about__info-item'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

/* ===== Contact Form Handling ===== */
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Create mailto link as fallback
        const subject = encodeURIComponent(`Contact from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoLink = `mailto:rahulpshetty777@gmail.com?subject=${subject}&body=${body}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message (optional)
        alert('Thank you for your message! Your email client should open shortly.');
        
        // Reset form
        contactForm.reset();
    });
}

/* ===== Download Resume Button ===== */
function downloadResume() {
    // Google Drive direct download link
    // Converted from: https://drive.google.com/file/d/1Z3TGi7NfDl9CpuqomHOstekUlqavyvC6/view?usp=drive_link
    const googleDriveFileId = '1Z3TGi7NfDl9CpuqomHOstekUlqavyvC6';
    // Direct download URL for Google Drive
    const resumeDownloadUrl = `https://drive.google.com/uc?export=download&id=${googleDriveFileId}`;
    
    // Open the download link in a new tab/window
    // This is the most reliable method for Google Drive downloads
    const link = document.createElement('a');
    link.href = resumeDownloadUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Add event listeners to all "Download Resume" buttons
document.addEventListener('DOMContentLoaded', () => {
    // Handle resume download buttons by ID
    const headerResumeBtn = document.getElementById('download-resume-header');
    const heroResumeBtn = document.getElementById('download-resume-hero');
    
    if (headerResumeBtn) {
        headerResumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            downloadResume();
        });
    }
    
    if (heroResumeBtn) {
        heroResumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            downloadResume();
        });
    }
    
    // Also handle any other buttons with "Download Resume" text as fallback
    document.querySelectorAll('a, button').forEach(element => {
        const text = element.textContent.toLowerCase().trim();
        if (text === 'download resume' && !element.id) {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                downloadResume();
            });
        }
    });
});

/* ===== Typing Effect for Hero (Optional Enhancement) ===== */
// Uncomment if you want a typing effect
/*
const heroName = document.querySelector('.hero__name');
if (heroName) {
    const text = heroName.textContent;
    heroName.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            heroName.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 500);
}
*/

/* ===== Initialize on Load ===== */
window.addEventListener('load', () => {
    // Set initial scroll position
    scrollHeader();
    scrollTop();
    scrollActive();
});

/* ===== Performance Optimization: Debounce Scroll Events ===== */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
const debouncedScrollHeader = debounce(scrollHeader, 10);
const debouncedScrollTop = debounce(scrollTop, 10);
const debouncedScrollActive = debounce(scrollActive, 10);

window.addEventListener('scroll', () => {
    debouncedScrollHeader();
    debouncedScrollTop();
    debouncedScrollActive();
});

