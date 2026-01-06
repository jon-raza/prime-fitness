// assets/js/script.js

$(document).ready(function() {
    // Mobile Navigation Toggle
    $('.hamburger').click(function() {
        $(this).toggleClass('active');
        $('.nav-menu').toggleClass('active');
    });

    // Close mobile menu when clicking on a link
    $('.nav-link').click(function() {
        $('.hamburger').removeClass('active');
        $('.nav-menu').removeClass('active');
    });

    // Testimonial Slider
    let currentTestimonial = 0;
    const testimonials = $('.testimonial');
    const dots = $('.dot');
    
    function showTestimonial(index) {
        testimonials.removeClass('active');
        dots.removeClass('active');
        
        testimonials.eq(index).addClass('active');
        dots.eq(index).addClass('active');
        currentTestimonial = index;
    }
    
    $('.next').click(function() {
        let nextIndex = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(nextIndex);
    });
    
    $('.prev').click(function() {
        let prevIndex = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(prevIndex);
    });
    
    dots.click(function() {
        let dotIndex = $(this).index();
        showTestimonial(dotIndex);
    });
    
    // Auto-rotate testimonials every 5 seconds
    setInterval(function() {
        let nextIndex = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(nextIndex);
    }, 5000);

    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            const hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 80
            }, 800);
        }
    });

    // Header scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.header').css('background-color', 'rgba(26, 26, 26, 0.98)');
        } else {
            $('.header').css('background-color', 'rgba(26, 26, 26, 0.95)');
        }
    });

    // Animate elements on scroll
    function animateOnScroll() {
        const elements = $('.feature-card, .service-card, .trainer-card');
        
        elements.each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('animated');
            }
        });
    }
    
    $(window).scroll(animateOnScroll);
    animateOnScroll(); // Run once on page load

    // Membership form validation (for membership page)
    $('#membershipForm').submit(function(e) {
        e.preventDefault();
        
        let isValid = true;
        const name = $('#name').val();
        const email = $('#email').val();
        const phone = $('#phone').val();
        const plan = $('#plan').val();
        
        // Simple validation
        if (name.trim() === '') {
            $('#nameError').text('Please enter your name');
            isValid = false;
        } else {
            $('#nameError').text('');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            $('#emailError').text('Please enter a valid email');
            isValid = false;
        } else {
            $('#emailError').text('');
        }
        
        if (plan === '') {
            $('#planError').text('Please select a membership plan');
            isValid = false;
        } else {
            $('#planError').text('');
        }
        
        if (isValid) {
            // Show success message
            $('.form-success').fadeIn();
            
            // In a real application, you would send the form data to a server here
            // For demo purposes, we'll just log the data
            console.log({
                name: name,
                email: email,
                phone: phone,
                plan: plan
            });
            
            // Reset form after 3 seconds
            setTimeout(function() {
                $('#membershipForm')[0].reset();
                $('.form-success').fadeOut();
            }, 3000);
        }
    });

    // Contact form validation (for contact page)
    $('#contactForm').submit(function(e) {
        e.preventDefault();
        
        let isValid = true;
        const contactName = $('#contactName').val();
        const contactEmail = $('#contactEmail').val();
        const message = $('#message').val();
        
        if (contactName.trim() === '') {
            $('#contactNameError').text('Please enter your name');
            isValid = false;
        } else {
            $('#contactNameError').text('');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(contactEmail)) {
            $('#contactEmailError').text('Please enter a valid email');
            isValid = false;
        } else {
            $('#contactEmailError').text('');
        }
        
        if (message.trim() === '') {
            $('#messageError').text('Please enter your message');
            isValid = false;
        } else {
            $('#messageError').text('');
        }
        
        if (isValid) {
            // Show success message
            $('.contact-success').fadeIn();
            
            // In a real application, you would send the form data to a server here
            // For demo purposes, we'll just log the data
            console.log({
                name: contactName,
                email: contactEmail,
                message: message
            });
            
            // Reset form after 3 seconds
            setTimeout(function() {
                $('#contactForm')[0].reset();
                $('.contact-success').fadeOut();
            }, 3000);
        }
    });

    // Gallery filter (for gallery page)
    $('.gallery-filter').click(function() {
        const filter = $(this).data('filter');
        
        $('.gallery-filter').removeClass('active');
        $(this).addClass('active');
        
        if (filter === 'all') {
            $('.gallery-item').fadeIn(400);
        } else {
            $('.gallery-item').each(function() {
                if ($(this).data('category') === filter) {
                    $(this).fadeIn(400);
                } else {
                    $(this).fadeOut(400);
                }
            });
        }
    });

    // Initialize tooltips
    $('[data-toggle="tooltip"]').tooltip();
});