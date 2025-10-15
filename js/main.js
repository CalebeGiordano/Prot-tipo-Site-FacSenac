// Funções gerais do site

// Rolagem suave para links âncora
function initSmoothScrolling() {
    const menuLinks = document.querySelectorAll('nav a[href^="#"]');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Para links internos na mesma página
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Configuração do vídeo
function initVideoModal() {
    const videoTrigger = document.getElementById('video-trigger');
    const videoModal = document.getElementById('video-modal');
    const closeVideoModal = document.getElementById('close-video-modal');
    
    if (videoTrigger && videoModal) {
        videoTrigger.addEventListener('click', () => {
            videoModal.style.display = 'flex';
        });
        
        closeVideoModal.addEventListener('click', () => {
            videoModal.style.display = 'none';
        });
        
        // Fecha modal ao clicar fora
        window.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                videoModal.style.display = 'none';
            }
        });
    }
}

// Inicialização geral
document.addEventListener('DOMContentLoaded', () => {
    initSmoothScrolling();
    initVideoModal();
    
    // Destacar link ativo na navegação
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
});