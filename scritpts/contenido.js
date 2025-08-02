// scripts/contenido.js
document.addEventListener('DOMContentLoaded', function() {
    // Animación de entrada para las tarjetas de blog
    const blogPosts = document.querySelectorAll('.blog-post');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                setTimeout(function() {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200); // Stagger animation
            }
        });
    }, observerOptions);

    // Configurar animación inicial y observar
    blogPosts.forEach(function(post) {
        post.style.opacity = '0';
        post.style.transform = 'translateY(50px)';
        post.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(post);
    });

    // Funcionalidad de "Leer más" (simulada)
    const readMoreButtons = document.querySelectorAll('.read-more');
    readMoreButtons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Efecto visual
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);

            // Simular carga de contenido
            const post = this.closest('.blog-post');
            showContentModal(post);
        });
    });

    // Efecto hover mejorado para las tarjetas
    blogPosts.forEach(function(post) {
        post.addEventListener('mouseenter', function() {
            const image = this.querySelector('.post-image');
            if (image) {
                image.style.transform = 'scale(1.05)';
            }
        });

        post.addEventListener('mouseleave', function() {
            const image = this.querySelector('.post-image');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    });

    // Animación para el CTA premium
    const premiumCTA = document.querySelector('.premium-cta');
    if (premiumCTA) {
        observer.observe(premiumCTA);
        premiumCTA.style.opacity = '0';
        premiumCTA.style.transform = 'translateY(30px)';
        premiumCTA.style.transition = 'opacity 1s ease, transform 1s ease';
    }

    // Filtro de búsqueda simple (opcional)
    addSearchFunctionality();
});

// Función para mostrar modal con contenido del artículo
function showContentModal(post) {
    const title = post.querySelector('h2').textContent;
    const excerpt = post.querySelector('.post-excerpt').textContent;
    
    // Crear modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 1rem;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        margin: 20px;
        position: relative;
        animation: modalSlideIn 0.3s ease-out;
    `;

    modalContent.innerHTML = `
        <button style="
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
        " onclick="this.closest('.modal').remove()">×</button>
        <h2 style="margin-bottom: 1rem; color: #333;">${title}</h2>
        <p style="margin-bottom: 1rem; color: #666;">${excerpt}</p>
        <p style="color: #666; line-height: 1.6;">
            Este es contenido de muestra para demostrar la funcionalidad del blog. 
            En una implementación real, aquí cargarías el contenido completo del artículo 
            desde tu base de datos o CMS. Puedes incluir imágenes, videos, 
            y cualquier otro tipo de contenido multimedia.
        </p>
        <div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #eee;">
            <a href="login.html" style="
                background: linear-gradient(45deg, #f093fb, #f5576c);
                color: white;
                padding: 0.8rem 1.5rem;
                border-radius: 25px;
                text-decoration: none;
                font-weight: 500;
                display: inline-block;
            ">Acceder a Contenido Premium</a>
        </div>
    `;

    modal.appendChild(modalContent);
    modal.className = 'modal';
    document.body.appendChild(modal);

    // Cerrar modal al hacer click fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Agregar animación CSS
    if (!document.querySelector('#modal-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: translateY(-50px) scale(0.9);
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

// Función para agregar funcionalidad de búsqueda
function addSearchFunctionality() {
    // Crear barra de búsqueda
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = `
        text-align: center;
        margin-bottom: 2rem;
    `;

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Buscar artículos...';
    searchInput.style.cssText = `
        padding: 1rem;
        border: 2px solid #74b9ff;
        border-radius: 25px;
        width: 100%;
        max-width: 400px;
        font-size: 1rem;
        outline: none;
        transition: all 0.3s ease;
    `;

    searchContainer.appendChild(searchInput);
    
    const contentGrid = document.querySelector('.content-grid');
    if (contentGrid) {
        contentGrid.parentNode.insertBefore(searchContainer, contentGrid);
    }

    // Funcionalidad de búsqueda
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const posts = document.querySelectorAll('.blog-post');

        posts.forEach(function(post) {
            const title = post.querySelector('h2').textContent.toLowerCase();
            const excerpt = post.querySelector('.post-excerpt').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
                post.style.display = 'block';
            } else {
                post.style.display = searchTerm === '' ? 'block' : 'none';
            }
        });
    });
}