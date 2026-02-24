// Radiance MedSpa - Interactive Features Inspired by Real MedSpa UX Patterns

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Consultation Form Handler
    const consultationForm = document.querySelector('.consultation-form');
    if (consultationForm) {
        consultationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Show success message (replace with actual form submission)
            showSuccessMessage('Thank you! We\'ll contact you within 24 hours to schedule your complimentary consultation.');
            
            // Reset form
            this.reset();
        });
    }

    // Book Consultation Button Handlers
    const bookButtons = document.querySelectorAll('.btn:contains("Book"), .cta-btn, .btn:contains("Consultation")');
    const allButtons = document.querySelectorAll('.btn, .cta-btn');
    const consultationButtons = Array.from(allButtons).filter(btn => 
        btn.textContent.includes('Book') || 
        btn.textContent.includes('Consultation') || 
        btn.textContent.includes('Schedule')
    );
    
    consultationButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.type !== 'submit') {
                e.preventDefault();
                
                // Scroll to contact form
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    const offsetTop = contactSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Focus on the form after scrolling
                    setTimeout(() => {
                        const firstInput = contactSection.querySelector('input');
                        if (firstInput) {
                            firstInput.focus();
                        }
                    }, 1000);
                }
            }
        });
    });

    // Treatment Learn More Handlers
    const learnMoreButtons = document.querySelectorAll('.btn.secondary');
    learnMoreButtons.forEach(button => {
        if (button.textContent.includes('Learn More')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get the treatment name from the card
                const treatmentCard = this.closest('.treatment-card');
                const treatmentName = treatmentCard.querySelector('h3').textContent;
                
                // Pre-fill the consultation form with the treatment interest
                const contactSection = document.getElementById('contact');
                const treatmentSelect = contactSection.querySelector('select');
                
                if (treatmentSelect) {
                    // Map treatment names to select values
                    const treatmentMap = {
                        'HydraFacial MD': 'hydrafacial',
                        'Microneedling & RF': 'microneedling',
                        'Chemical Peels': 'chemical-peel',
                        'Laser Skin Resurfacing': 'laser'
                    };
                    
                    const selectValue = treatmentMap[treatmentName] || 'consultation';
                    treatmentSelect.value = selectValue;
                }
                
                // Scroll to form
                const offsetTop = contactSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            });
        }
    });

    // Scroll Animation for Cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply animation to cards
    const animatedElements = document.querySelectorAll('.service-card, .treatment-card, .testimonial-card, .feature-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Header Background Change on Scroll
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#ffffff';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });

    // Form Validation Enhancement
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#ef4444';
                this.style.backgroundColor = '#fef2f2';
            } else {
                this.style.borderColor = '#e8e2db';
                this.style.backgroundColor = '#faf8f5';
            }
        });

        input.addEventListener('focus', function() {
            this.style.borderColor = '#d4a574';
            this.style.backgroundColor = '#ffffff';
        });
    });

    // Treatment Card Hover Effects
    const treatmentCards = document.querySelectorAll('.treatment-card');
    treatmentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 15px 50px rgba(212, 165, 116, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.boxShadow = '0 4px 20px rgba(212, 165, 116, 0.15)';
            }
        });
    });

    // Stats Counter Animation
    const statsNumbers = document.querySelectorAll('.stat-number, .proof-number');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statsNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    function animateNumber(element) {
        const finalNumber = element.textContent;
        const isDecimal = finalNumber.includes('.');
        const numericValue = parseFloat(finalNumber.replace(/[^0-9.]/g, ''));
        
        if (isNaN(numericValue)) return;
        
        let startNumber = 0;
        const increment = numericValue / 50;
        const timer = setInterval(function() {
            startNumber += increment;
            if (startNumber >= numericValue) {
                startNumber = numericValue;
                clearInterval(timer);
            }
            
            if (isDecimal) {
                element.textContent = finalNumber.replace(/[\d.]+/, startNumber.toFixed(1));
            } else {
                element.textContent = finalNumber.replace(/\d+/, Math.floor(startNumber).toLocaleString());
            }
        }, 30);
    }

    // Success Message Function
    function showSuccessMessage(message) {
        // Create success modal
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 3rem;
            border-radius: 20px;
            text-align: center;
            max-width: 500px;
            margin: 0 2rem;
            box-shadow: 0 20px 60px rgba(212, 165, 116, 0.3);
        `;
        
        modalContent.innerHTML = `
            <div style="color: #d4a574; font-size: 3rem; margin-bottom: 1rem;">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3 style="color: #4a4a4a; margin-bottom: 1rem; font-family: 'Playfair Display', serif;">Thank You!</h3>
            <p style="color: #6b6b6b; margin-bottom: 2rem; line-height: 1.6;">${message}</p>
            <button onclick="this.closest('div').remove()" style="background: #d4a574; color: white; border: none; padding: 1rem 2rem; border-radius: 30px; font-weight: 600; cursor: pointer;">Close</button>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (modal.parentNode) {
                modal.remove();
            }
        }, 5000);
    }

    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 6) {
                value = `(${value.slice(0,3)}) ${value.slice(3,6)}-${value.slice(6,10)}`;
            } else if (value.length >= 3) {
                value = `(${value.slice(0,3)}) ${value.slice(3)}`;
            }
            e.target.value = value;
        });
    });
});

console.log('🌸 Radiance MedSpa website loaded - inspired by authentic medspa design patterns!');