// Create falling rose petals
function createRosePetal() {
    const petal = document.createElement('div');
    petal.className = 'rose-petal';
    petal.textContent = '🌹';
    petal.style.left = Math.random() * window.innerWidth + 'px';
    petal.style.animationDuration = (Math.random() * 3 + 5) + 's';
    petal.style.animationDelay = '0s';
    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 8000);
}

// Create petals every 2 seconds
setInterval(createRosePetal, 2000);

// Create initial petals
for (let i = 0; i < 5; i++) {
    setTimeout(createRosePetal, i * 400);
}

// Smooth scroll behavior
function scrollToSection(element) {
    element.scrollIntoView({ behavior: 'smooth' });
}

// Reveal Secret Function
function revealSecret() {
    const secretSection = document.getElementById('secretSection');
    secretSection.classList.add('revealed');
    
    // Scroll to secret
    setTimeout(() => {
        scrollToSection(secretSection);
    }, 100);
    
    // Create particle burst
    createParticleBurst(window.innerWidth / 2, window.innerHeight / 2);
}

// Surprise function
function showSurprise() {
    const msg = document.getElementById('floatingMsg');
    msg.classList.add('show');

    // Create multiple sparkles and particles
    for (let i = 0; i < 30; i++) {
        createSparkle();
        setTimeout(() => createParticle(), i * 30);
    }

    // Hide message after 4 seconds
    setTimeout(() => {
        msg.classList.remove('show');
    }, 4000);

    // Alert with sweet message
    setTimeout(() => {
        alert('🌹 You are the most beautiful person I know!\n\nHappy Rose Day to the love of my life! 💕\n\nI love you more with every passing day!');
    }, 500);
}

// Create sparkles with physics
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = Math.random() * window.innerHeight + 'px';
    sparkle.style.animation = `fall ${Math.random() * 2 + 2}s ease-out forwards`;
    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 3000);
}

// Create particles
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    const size = Math.random() * 8 + 4;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    document.getElementById('particleContainer').appendChild(particle);

    // Animate particle
    let vx = (Math.random() - 0.5) * 4;
    let vy = (Math.random() - 0.5) * 4 - 2;
    let life = 1;
    
    const animate = setInterval(() => {
        x += vx;
        y += vy;
        vy += 0.1; // gravity
        life -= 0.02;
        
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.opacity = life;
        
        if (life <= 0) {
            clearInterval(animate);
            particle.remove();
        }
    }, 30);
}

// Create particle burst effect
function createParticleBurst(x, y) {
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        const size = Math.random() * 6 + 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        document.getElementById('particleContainer').appendChild(particle);

        const angle = (Math.PI * 2 * i) / 25;
        const velocity = Math.random() * 5 + 3;
        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity;
        let life = 1;
        let px = x;
        let py = y;
        
        const animate = setInterval(() => {
            px += vx;
            py += vy;
            vy += 0.2; // gravity
            life -= 0.03;
            
            particle.style.left = px + 'px';
            particle.style.top = py + 'px';
            particle.style.opacity = life;
            
            if (life <= 0) {
                clearInterval(animate);
                particle.remove();
            }
        }, 30);
    }
}

// Add sparkles on mouse move
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.97) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.animation = `fall 1.5s ease-out forwards`;
        sparkle.style.opacity = '0.6';
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1500);
    }
});

// Observe elements for scroll animations
function observeElements() {
    const elements = document.querySelectorAll('.message-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideIn 0.8s ease-out forwards';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
}

// Hide loading screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 2000);
    }
    
    console.log('🌹 Happy Rose Day! 🌹');
    observeElements();
});

// Mobile responsive adjustments
if (window.innerWidth < 768) {
    document.querySelectorAll('.float-element').forEach(el => {
        el.style.opacity = '0.08';
    });
}
