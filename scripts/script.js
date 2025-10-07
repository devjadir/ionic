 
        // Inicializar EmailJS
        emailjs.init('nWexO8PD2W3waQ2Fj');

        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        console.log(menuToggle)
        console.log(navLinks)

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            console.log(navLinks.classList)
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                navLinks.classList.remove('active');
            });
        });

        // Fade in animation on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Form submission con EmailJS
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            // Cambiar texto del botón mientras se envía
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            // Enviar email con EmailJS
            emailjs.sendForm('service_vadk5gs', 'template_52rb65p', this)
                .then(function(response) {
                    console.log('Éxito:', response.status, response.text);
                    alert('¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.');
                    document.getElementById('contactForm').reset();
                }, function(error) {
                    console.log('Error:', error);
                    alert('Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo o contáctanos por WhatsApp.');
                })
                .finally(function() {
                    // Restaurar botón
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
        });

        // Header background on scroll
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(15, 23, 42, 0.98)';
            } else {
                header.style.background = 'rgba(15, 23, 42, 0.95)';
            }
        });
    