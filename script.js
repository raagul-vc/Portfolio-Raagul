// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Animate Skill Bars on Scroll
const skillBars = document.querySelectorAll('.skill-progress');

const animateSkillBars = () => {
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        const rect = bar.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible && bar.style.width === '0px' || bar.style.width === '') {
            setTimeout(() => {
                bar.style.width = progress + '%';
            }, 100);
        }
    });
};

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// Contact Form Submission (guarded)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values (may not exist if user uses a different form structure)
        const nameEl = document.getElementById('name');
        const emailEl = document.getElementById('email');
        const messageEl = document.getElementById('message');

        const name = nameEl ? nameEl.value.trim() : '';
        const email = emailEl ? emailEl.value.trim() : '';
        const message = messageEl ? messageEl.value.trim() : '';

        if (name && email && message) {
            // Simple success UX; form submission handling may be elsewhere (Formspree)
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Fade in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in effect
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Show first section immediately
    if (sections.length > 0) {
        sections[0].style.opacity = '1';
        sections[0].style.transform = 'translateY(0)';
    }
});

/* Neuron-like interactive grey particles background */
(function() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    const DPR = Math.max(1, window.devicePixelRatio || 1);

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * DPR);
        canvas.height = Math.floor(height * DPR);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    window.addEventListener('resize', resize);
    resize();

    // particles/neurons
    const particles = [];
    const PARTICLE_COUNT = Math.min(100, Math.floor((width * height) / 25000));

    const mouse = { x: null, y: null, radius: 150 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    window.addEventListener('mouseout', () => { 
        mouse.x = null; 
        mouse.y = null; 
    });
    
    window.addEventListener('click', (e) => {
        // Create neuron burst on click
        for (let i = 0; i < 5; i++) {
            const angle = (Math.PI * 2 * i) / 5;
            const distance = 30 + Math.random() * 20;
            particles.push(new Neuron(
                e.clientX + Math.cos(angle) * distance, 
                e.clientY + Math.sin(angle) * distance, 
                true
            ));
        }
    });

    class Neuron {
        constructor(x, y, temporary=false) {
            this.x = x != null ? x : Math.random() * width;
            this.y = y != null ? y : Math.random() * height;
            const speed = temporary ? (Math.random() * 1.5 + 0.5) : (Math.random() * 0.5 + 0.1);
            const angle = Math.random() * Math.PI * 2;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.radius = temporary ? (Math.random() * 2 + 1.5) : (Math.random() * 2.5 + 2);
            this.coreRadius = this.radius * 0.4;
            this.pulsePhase = Math.random() * Math.PI * 2;
            this.pulseSpeed = 0.02 + Math.random() * 0.02;
            this.life = temporary ? 120 : Infinity;
            this.connections = [];
        }

        update() {
            // Mouse interaction - repulsion effect
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const distance = Math.hypot(dx, dy);
                
                if (distance < mouse.radius && distance > 0) {
                    const force = (1 - distance / mouse.radius) * 1.2;
                    const angle = Math.atan2(dy, dx);
                    this.vx += Math.cos(angle) * force;
                    this.vy += Math.sin(angle) * force;
                }
            }

            // Natural movement with slight wandering
            this.vx *= 0.98;
            this.vy *= 0.98;
            this.vx += (Math.random() - 0.5) * 0.1;
            this.vy += (Math.random() - 0.5) * 0.1;
            
            // Update position
            this.x += this.vx;
            this.y += this.vy;

            // Wrap around edges
            if (this.x < -20) this.x = width + 20;
            if (this.x > width + 20) this.x = -20;
            if (this.y < -20) this.y = height + 20;
            if (this.y > height + 20) this.y = -20;

            // Update pulse animation
            this.pulsePhase += this.pulseSpeed;

            // Decrease life for temporary neurons
            if (this.life !== Infinity) {
                this.life--;
            }
        }

        draw() {
            const pulse = 1 + Math.sin(this.pulsePhase) * 0.15;
            const currentRadius = this.radius * pulse;
            const currentCoreRadius = this.coreRadius * pulse;

            // Draw neuron connections (dendrites) - subtle grey lines
            this.connections.forEach(connection => {
                const dx = connection.x - this.x;
                const dy = connection.y - this.y;
                const distance = Math.hypot(dx, dy);
                const maxDistance = 150;
                
                if (distance < maxDistance) {
                    const alpha = 0.2 * (1 - distance / maxDistance);
                    ctx.strokeStyle = `rgba(120, 120, 120, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(connection.x, connection.y);
                    ctx.stroke();
                }
            });

            // Draw neuron body (soma) - grey gradient
            const gradient = ctx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, currentRadius * 3
            );
            gradient.addColorStop(0, `rgba(160, 160, 160, 0.8)`);
            gradient.addColorStop(0.4, `rgba(140, 140, 140, 0.5)`);
            gradient.addColorStop(0.7, `rgba(120, 120, 120, 0.2)`);
            gradient.addColorStop(1, `rgba(100, 100, 100, 0)`);
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, currentRadius * 3, 0, Math.PI * 2);
            ctx.fill();

            // Draw neuron core (nucleus) - darker grey
            ctx.fillStyle = `rgba(100, 100, 100, 0.9)`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, currentCoreRadius, 0, Math.PI * 2);
            ctx.fill();

            // Draw inner highlight
            ctx.fillStyle = `rgba(180, 180, 180, 0.4)`;
            ctx.beginPath();
            ctx.arc(this.x - currentCoreRadius * 0.3, this.y - currentCoreRadius * 0.3, currentCoreRadius * 0.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particles.length = 0;
        const count = Math.max(50, PARTICLE_COUNT);
        for (let i = 0; i < count; i++) {
            particles.push(new Neuron());
        }
    }

    function updateConnections() {
        // Update connections between nearby neurons
        for (let i = 0; i < particles.length; i++) {
            particles[i].connections = [];
            for (let j = 0; j < particles.length; j++) {
                if (i !== j) {
                    const dx = particles[j].x - particles[i].x;
                    const dy = particles[j].y - particles[i].y;
                    const distance = Math.hypot(dx, dy);
                    if (distance < 150) {
                        particles[i].connections.push({
                            x: particles[j].x,
                            y: particles[j].y,
                            distance: distance
                        });
                    }
                }
            }
        }
    }

    function tick() {
        // Clear canvas completely
        ctx.clearRect(0, 0, width, height);

        // Update connections periodically
        if (Math.random() < 0.1) {
            updateConnections();
        }

        // Update and draw neurons
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.update();
            p.draw();
            
            // Remove temporary neurons
            if (p.life === 0) {
                particles.splice(i, 1);
            }
        }

        // Draw connections to mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const distance = Math.hypot(dx, dy);
                
                if (distance < 180) {
                    const alpha = 0.15 * (1 - distance / 180);
                    ctx.strokeStyle = `rgba(130, 130, 130, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.setLineDash([2, 3]);
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                    ctx.setLineDash([]);
                }
            }
        }

        // Maintain particle count
        if (particles.length < 60) {
            particles.push(new Neuron());
        }

        requestAnimationFrame(tick);
    }

    initParticles();
    updateConnections();
    tick();
})();

