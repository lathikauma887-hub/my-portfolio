/* ====================================================
   PORTFOLIO INTERACTIVE LOGIC - M. LATHIKA
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initThemeToggle();
    initMobileNavigation();
    initCursorGlow();
    initBiotechCanvasParticles();
    initTypewriter();
    initScrollRevealAndProgressBars();
    initProjectModals();
    initActiveNavScrollSpy();
});

/* ----------------------------------------------------
   1. LIGHT & DARK THEME SWITCHER
   ---------------------------------------------------- */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage for preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

    themeBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });
}

/* ----------------------------------------------------
   2. MOBILE NAVIGATION DRAWER
   ---------------------------------------------------- */
function initMobileNavigation() {
    const toggleBtn = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Toggle menu
    toggleBtn.addEventListener('click', () => {
        toggleBtn.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close menu when clicking links
    links.forEach(link => {
        link.addEventListener('click', () => {
            toggleBtn.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // Add scrolled class to navbar when scrolling down
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ----------------------------------------------------
   3. CUSTOM GLOWING CURSOR & CARD GLOW INTERACTION
   ---------------------------------------------------- */
function initCursorGlow() {
    const glowElement = document.getElementById('cursor-glow');
    const cards = document.querySelectorAll('.glass-card');
    
    // Position pointer glow
    window.addEventListener('mousemove', (e) => {
        // Move absolute cursor glow element smoothly
        glowElement.style.left = e.clientX + 'px';
        glowElement.style.top = e.clientY + 'px';
    });

    // Update individual cards inner radial glow vector coordinates
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Set variables dynamically in card CSS
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

/* ----------------------------------------------------
   4. CANVASE BIOTECH CELL & PARTICLE SYSTEM
   ---------------------------------------------------- */
function initBiotechCanvasParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const maxParticles = 65;

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 1;
            this.speedX = (Math.random() - 0.5) * 0.35;
            this.speedY = (Math.random() - 0.5) * 0.35;
            this.hue = Math.random() > 0.5 ? 270 : 172; // Hues for purple (270) and cyan (172)
            this.opacity = Math.random() * 0.4 + 0.15;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce off boundaries
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 85%, 60%, ${this.opacity})`;
            ctx.fill();
        }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
        particlesArray.push(new Particle());
    }

    // Connect particles with network grid lines
    function connectParticles() {
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a + 1; b < particlesArray.length; b++) {
                const dx = particlesArray[a].x - particlesArray[b].x;
                const dy = particlesArray[a].y - particlesArray[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    // Connection line styling
                    const grad = ctx.createLinearGradient(
                        particlesArray[a].x, particlesArray[a].y,
                        particlesArray[b].x, particlesArray[b].y
                    );
                    grad.addColorStop(0, `hsla(${particlesArray[a].hue}, 85%, 60%, ${0.08 * (1 - distance/120)})`);
                    grad.addColorStop(1, `hsla(${particlesArray[b].hue}, 85%, 60%, ${0.08 * (1 - distance/120)})`);
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    animate();
}

/* ----------------------------------------------------
   5. TYPEWRITER EFFECT
   ---------------------------------------------------- */
function initTypewriter() {
    const words = [
        "Biomedical Engineering Student",
        "Medical Technology Innovator",
        "Programming & IoT Developer"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpan = document.querySelector('.typing-text');
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            charIndex--;
            typingSpeed = 50; // faster deletion
        } else {
            charIndex++;
            typingSpeed = 100; // standard typing
        }

        typingSpan.textContent = currentWord.substring(0, charIndex);

        // Word completed typing
        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 1500; // Hold word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // brief pause before next word
        }

        setTimeout(type, typingSpeed);
    }
    
    // Start typing
    setTimeout(type, 1000);
}

/* ----------------------------------------------------
   6. SCROLL REVEAL OBSERVER & GLOWING PROGRESS BARS
   ---------------------------------------------------- */
function initScrollRevealAndProgressBars() {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it is the skills section, animate progress bars
                if (entry.target.id === 'skills') {
                    animateProgressBars(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    function animateProgressBars(skillsSection) {
        const fills = skillsSection.querySelectorAll('.skill-progress-fill');
        fills.forEach(fill => {
            const skillItem = fill.closest('.skill-item');
            const percentText = skillItem.querySelector('.skill-percentage').textContent;
            const targetWidth = percentText; // Get percentage string (e.g. "80%")
            
            // Set width to trigger CSS transitions
            setTimeout(() => {
                fill.style.width = targetWidth;
            }, 100);
        });
    }
}

/* ----------------------------------------------------
   7. INTERACTIVE PROJECTS DETAIL MODAL SHEETS
   ---------------------------------------------------- */
const projectData = {
    "incubator": {
        title: "IoT-Based Smart Neonatal Incubator Monitoring",
        category: "IoT Healthcare / Embedded Systems",
        tags: ["Arduino", "IoT", "Microcontroller", "Labcentre"],
        desc: "Designed and engineered an advanced glassmorphic smart monitoring system for neonatal incubators using intelligent sensor nodes. This platform processes core infant health vitals and streams telemetry parameters securely for real-time remote assessment.",
        specs: [
            "Integrates digital DHT11/DHT22 temperature & humidity networks for precision incubator cabin tracking.",
            "Leverages wireless microcontroller nodes (ESP8266/ESP32) for secure telemetry transmission via MQTT protocols.",
            "Includes autonomous safety alarm relays triggered instantly if parameters deviate from medical safety thresholds.",
            "Fully mapped and simulated in Labcentre Proteus ISIS, proving circuit stability and system responsiveness."
        ]
    },
    "gas-mask": {
        title: "Bio-Active Herbal Multi-Gas Detection & Neutralization Mask",
        category: "Safety Engineering & Biochemistry",
        tags: ["Sensors", "Bio-active Compounds", "Gas Neutralization", "Safety Design"],
        desc: "A research-focused project integrating organic biochemistries with modern analytical electronic sensors. The system is designed to identify hazardous atmospheric emissions and deploy neutralizing mechanisms through a wearable active filter barrier.",
        specs: [
            "Engineered sensory arrays mapping toxic environmental gasses like CO2, Methane, and SO2 in real-time.",
            "Utilized herbal bio-active compounds specifically formulated to absorb and neutralize heavy molecular gas loads.",
            "Active micro-ventilator integration that throttles filtration speeds based on gas concentration levels.",
            "Compact, lightweight wearable casing designed using ergonomic CAD schematics and biomechanical concepts."
        ]
    }
};

function initProjectModals() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    const cards = document.querySelectorAll('.project-card');
    
    const mCategory = document.getElementById('modal-project-category');
    const mTitle = document.getElementById('modal-project-title');
    const mTags = document.getElementById('modal-project-tags');
    const mDesc = document.getElementById('modal-project-desc');
    const mSpecs = document.getElementById('modal-project-specs');

    function openModal(projectId) {
        const data = projectData[projectId];
        if (!data) return;

        // Set text content
        mCategory.textContent = data.category;
        mTitle.textContent = data.title;
        mDesc.textContent = data.desc;

        // Populate tags
        mTags.innerHTML = '';
        data.tags.forEach(t => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = t;
            mTags.appendChild(span);
        });

        // Populate technical list
        mSpecs.innerHTML = '';
        data.specs.forEach(spec => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${spec}`;
            mSpecs.appendChild(li);
        });

        // Open modal with transitions
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Attach trigger event listeners to project cards
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project-id');
            openModal(projectId);
        });
    });

    closeBtn.addEventListener('click', closeModal);

    // Close when clicking overlay backdrop
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
}

/* ----------------------------------------------------
   8. ACTIVE NAV LINK SCROLLSPY HIGHLIGHT
   ---------------------------------------------------- */
function initActiveNavScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Scroll buffer offset
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}
