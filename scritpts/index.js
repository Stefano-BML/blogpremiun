// scripts/index.js
document.addEventListener('DOMContentLoaded', function() {
    // Animaciones suaves al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);

    // Observar elementos para animación
    const elementsToAnimate = document.querySelectorAll('.blog-card, .section-title');
    elementsToAnimate.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });

    // Smooth scroll para enlaces internos
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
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

    // Efecto parallax sutil en el hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Efectos hover mejorados para las tarjetas de blog
    const blogCards = document.querySelectorAll('.blog-card');
    blogCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            const image = this.querySelector('.blog-card-image');
            const icon = this.querySelector('.card-image-icon');
            if (image && icon) {
                image.style.transform = 'scale(1.05)';
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const image = this.querySelector('.blog-card-image');
            const icon = this.querySelector('.card-image-icon');
            if (image && icon) {
                image.style.transform = 'scale(1)';
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Manejar botones de contenido premium bloqueado
    const premiumButtons = document.querySelectorAll('.premium-locked');
    premiumButtons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showPremiumModal();
        });
    });

    // Agregar efecto de partículas de fondo
    createBackgroundParticles();

    // Inicializar contador de estadísticas (opcional)
    initStatsCounter();
});

// Función para mostrar modal de contenido premium
function showPremiumModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        backdrop-filter: blur(10px);
        animation: modalFadeIn 0.3s ease-out;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 3rem;
        border-radius: 2rem;
        max-width: 500px;
        text-align: center;
        position: relative;
        border: 2px solid rgba(255, 215, 0, 0.3);
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
        animation: modalSlideIn 0.4s ease-out;
        margin: 20px;
    `;

    modalContent.innerHTML = `
        <button style="
            position: absolute;
            top: 15px;
            right: 20px;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            width: 35px;
            height: 35px;
            border-radius: 50%;
            font-size: 18px;
            cursor: pointer;
            transition: all 0.3s ease;
        " onmouseover="this.style.background='rgba(255, 255, 255, 0.3)'" 
           onmouseout="this.style.background='rgba(255, 255, 255, 0.2)'"
           onclick="this.closest('.premium-modal').remove()">×</button>
        
        <div style="font-size: 4rem; margin-bottom: 1rem;">🔒</div>
        <h2 style="margin-bottom: 1rem; font-size: 2rem;">Contenido Premium</h2>
        <p style="margin-bottom: 2rem; opacity: 0.9; line-height: 1.6;">
            Este contenido está disponible exclusivamente para miembros premium. 
            Accede a análisis detallados, casos de estudio reales y herramientas profesionales.
        </p>
        
        <div style="background: rgba(255, 255, 255, 0.1); padding: 1.5rem; border-radius: 1rem; margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem; color: #ffd700;">🎯 Con el acceso premium obtienes:</h3>
            <div style="text-align: left; display: grid; gap: 0.5rem;">
                <div>✅ Análisis financieros con números reales</div>
                <div>✅ Casos de estudio detallados paso a paso</div>
                <div>✅ Herramientas y calculadoras profesionales</div>
                <div>✅ Templates de business plan</div>
                <div>✅ Estrategias probadas de crecimiento</div>
                <div>✅ Acceso a contenido actualizado semanalmente</div>
            </div>
        </div>
        
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <a href="login.html" style="
                background: linear-gradient(45deg, #ffd700, #ffed4e);
                color: #333;
                padding: 1rem 2rem;
                border-radius: 50px;
                text-decoration: none;
                font-weight: bold;
                text-transform: uppercase;
                letter-spacing: 1px;
                transition: all 0.3s ease;
                display: inline-block;
            " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 25px rgba(255, 215, 0, 0.4)'"
               onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'">
                Acceder Ahora
            </a>
            <button onclick="this.closest('.premium-modal').remove()" style="
                background: rgba(255, 255, 255, 0.2);
                color: white;
                padding: 1rem 2rem;
                border-radius: 50px;
                border: 2px solid rgba(255, 255, 255, 0.3);
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='rgba(255, 255, 255, 0.3)'"
               onmouseout="this.style.background='rgba(255, 255, 255, 0.2)'">
                Cerrar
            </button>
        </div>
    `;

    modal.appendChild(modalContent);
    modal.className = 'premium-modal';
    document.body.appendChild(modal);

    // Cerrar modal al hacer click fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Agregar animaciones CSS si no existen
    if (!document.querySelector('#premium-modal-styles')) {
        const style = document.createElement('style');
        style.id = 'premium-modal-styles';
        style.textContent = `
            @keyframes modalFadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: translateY(-30px) scale(0.95);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para crear partículas de fondo
function createBackgroundParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            pointer-events: none;
            animation: float ${Math.random() * 4 + 3}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        hero.appendChild(particle);
    }

    // Agregar keyframes para la animación de partículas si no existen
    if (!document.querySelector('#particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes float {
                0%, 100% { 
                    transform: translateY(0) rotate(0deg); 
                    opacity: 0.3; 
                }
                25% { 
                    transform: translateY(-15px) rotate(90deg); 
                    opacity: 0.8; 
                }
                50% { 
                    transform: translateY(-25px) rotate(180deg); 
                    opacity: 1; 
                }
                75% { 
                    transform: translateY(-15px) rotate(270deg); 
                    opacity: 0.8; 
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para inicializar contador de estadísticas
function initStatsCounter() {
    const stats = [
        { element: '.hero-content', stat: 'usuarios activos', target: 1250 },
        { element: '.blog-sections', stat: 'artículos publicados', target: 150 }
    ];

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // Aquí podrías agregar contadores animados si quisieras
                // Por ahora solo registramos que la sección es visible
                console.log('Sección visible:', entry.target.className);
            }
        });
    });

    stats.forEach(function(stat) {
        const element = document.querySelector(stat.element);
        if (element) {
            observer.observe(element);
        }
    });
}

// Función expuesta globalmente para el modal premium
window.showPremiumModal = showPremiumModal;