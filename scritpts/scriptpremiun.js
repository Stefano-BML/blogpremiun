// scripts/scriptpremiun.js - Solo funcionalidad de tabs

document.addEventListener('DOMContentLoaded', function() {
    console.log('Configurando tabs...');
    
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    console.log('Botones de tab encontrados:', tabButtons.length);
    console.log('Contenidos de tab encontrados:', tabContents.length);
    
    // Mostrar el primer tab por defecto
    if (tabContents.length > 0) {
        tabContents[0].classList.add('active');
    }
    if (tabButtons.length > 0) {
        tabButtons[0].classList.add('active');
    }

    tabButtons.forEach((button, index) => {
        console.log(`Tab ${index}:`, button.textContent, button.getAttribute('data-tab'));
        
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            console.log('Tab clickeado:', targetTab);

            // Remover clase active de todos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Mostrar el contenido correspondiente
            const targetContent = document.getElementById(targetTab);
            console.log('Contenido objetivo:', targetContent);
            
            if (targetContent) {
                targetContent.classList.add('active');
                console.log('Contenido activado:', targetTab);
            } else {
                console.error('No se encontró contenido para:', targetTab);
                
                // Listar todos los elementos con ID
                const allIds = document.querySelectorAll('[id]');
                console.log('Todos los IDs disponibles:');
                allIds.forEach(el => console.log('- ', el.id));
            }
        });
    });
    
    // Debug: Verificar estructura HTML
    setTimeout(() => {
        console.log('=== DEBUG TABS ===');
        const premiumTabs = document.querySelector('.premium-tabs');
        if (premiumTabs) {
            console.log('Premium tabs HTML:', premiumTabs.innerHTML);
        }
        
        const allTabContent = document.querySelectorAll('[id*="tab"], [id*="articulos"], [id*="herramientas"], [id*="casos"]');
        console.log('Posibles contenidos de tab:', allTabContent);
        
        tabContents.forEach((content, index) => {
            console.log(`Tab content ${index}:`, content.id, content.classList.contains('active') ? 'ACTIVO' : 'INACTIVO');
        });
    }, 1000);
});