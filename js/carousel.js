// Funcionalidade do carrossel

// Elementos do carrossel
const carouselSlides = document.querySelector('.carousel-slides');
const carouselIndicators = document.querySelectorAll('.carousel-indicator');
const prevButton = document.querySelector('.carousel-prev');
const nextButton = document.querySelector('.carousel-next');

// Variáveis do carrossel
let currentSlide = 0;
const totalSlides = 4;
let carouselInterval;

// Função para ir para um slide específico
function goToSlide(slideIndex) {
    if (!carouselSlides) return;
    
    currentSlide = slideIndex;
    carouselSlides.style.transform = `translateX(-${currentSlide * 25}%)`;
    
    // Atualiza indicadores
    carouselIndicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
    
    // Reinicia o intervalo automático
    resetCarouselInterval();
}

// Função para ir para o próximo slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
}

// Função para ir para o slide anterior
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    goToSlide(currentSlide);
}

// Função para iniciar o carrossel automático
function startCarouselInterval() {
    carouselInterval = setInterval(nextSlide, 5000);
}

// Função para reiniciar o carrossel automático
function resetCarouselInterval() {
    clearInterval(carouselInterval);
    startCarouselInterval();
}

// Inicialização do carrossel
function initCarousel() {
    if (!carouselSlides) return;
    
    // Configuração do carrossel
    if (prevButton && nextButton) {
        prevButton.addEventListener('click', prevSlide);
        nextButton.addEventListener('click', nextSlide);
    }
    
    // Adiciona eventos aos indicadores
    carouselIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
        });
    });
    
    // Inicia o carrossel automático
    startCarouselInterval();
    
    // Pausa o carrossel quando o mouse está sobre ele
    document.querySelector('.carousel').addEventListener('mouseenter', () => {
        clearInterval(carouselInterval);
    });
    
    // Retoma o carrossel quando o mouse sai
    document.querySelector('.carousel').addEventListener('mouseleave', () => {
        startCarouselInterval();
    });
}

// Inicializa o carrossel quando a página carrega
document.addEventListener('DOMContentLoaded', initCarousel);