// Dados dos cursos de graduação
const courses = [
    {
        id: 1,
        name: "Direito",
        duration: "10 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Direito, Relações Internacionais e Ciência Política",
        icon: "⚖️",
        image: "img/cursos/direito.jpg"
    },
    {
        id: 2,
        name: "Odontologia",
        duration: "10 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Saúde",
        icon: "🦷",
        image: "img/cursos/odontologia.jpg"
    },
    {
        id: 3,
        name: "Enfermagem",
        duration: "8 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Saúde",
        icon: "💊",
        image: "img/cursos/enfermagem.jpg"
    },
    {
        id: 4,
        name: "Ciências Contábeis",
        duration: "8 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Ciências Sociais Aplicadas",
        icon: "📊",
        image: "img/cursos/contabeis.jpg"
    },
    {
        id: 5,
        name: "Pedagogia",
        duration: "8 semestres",
        degree: "Licenciatura",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Ciências Humanas",
        icon: "📚",
        image: "img/cursos/pedagogia.jpg"
    },
    {
        id: 6,
        name: "Farmácia",
        duration: "8 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Saúde",
        icon: "🧪",
        image: "img/cursos/farmacia.jpg"
    },
    {
        id: 7,
        name: "Biomedicina",
        duration: "8 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Jessé Freire",
        area: "Saúde",
        icon: "🔬",
        image: "img/cursos/biomedicina.jpg"
    },
    {
        id: 8,
        name: "Psicologia",
        duration: "10 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Jessé Freire",
        area: "Saúde",
        icon: "🧠",
        image: "img/cursos/psicologia.jpg"
    },
    {
        id: 9,
        name: "Análise e Desenvolvimento de Sistemas",
        duration: "4 semestres",
        degree: "Tecnológico",
        modality: "EAD",
        campus: "EAD",
        area: "Tecnologia",
        icon: "💻",
        image: "img/cursos/ads.jpg"
    },
    {
        id: 10,
        name: "Design Gráfico",
        duration: "4 semestres",
        degree: "Tecnológico",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Arquitetura, Design, Artes e Moda",
        icon: "🎨",
        image: "img/cursos/design.jpg"
    },
    {
        id: 11,
        name: "Jornalismo",
        duration: "8 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Pátio Brasil",
        area: "Comunicação",
        icon: "📰",
        image: "img/cursos/jornalismo.jpg"
    },
    {
        id: 12,
        name: "Relações Internacionais",
        duration: "8 semestres",
        degree: "Bacharelado",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Direito, Relações Internacionais e Ciência Política",
        icon: "🌍",
        image: "img/cursos/relacoes-internacionais.jpg"
    }
];

// Elementos DOM
const coursesContainer = document.getElementById('courses-container');
const courseModal = document.getElementById('course-modal');
const modalCourseName = document.getElementById('modal-course-name');
const modalCourseDetails = document.getElementById('modal-course-details');
const closeModalBtn = document.getElementById('close-modal');
const sortSelect = document.getElementById('sort-by');
const filterCheckboxes = document.querySelectorAll('.filter-option input');

// Função para renderizar os cursos
function renderCourses(coursesToRender) {
    if (!coursesContainer) return;
    
    coursesContainer.innerHTML = '';
    
    if (coursesToRender.length === 0) {
        coursesContainer.innerHTML = '<p class="no-courses">Nenhum curso encontrado com os filtros selecionados.</p>';
        return;
    }
    
    coursesToRender.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <div class="course-image">
                <!-- Imagem do curso - substitua pelo caminho real da imagem -->
                <div class="icon-placeholder">${course.icon}</div>
                <!-- <img src="${course.image}" alt="${course.name}" /> -->
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.name}</h3>
                <span class="course-type">${course.degree}</span>
                
                <div class="course-meta-grid">
                    <div class="meta-item">
                        <span class="meta-label">Duração</span>
                        <span class="meta-value">${course.duration}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Modalidade</span>
                        <span class="meta-value">${course.modality}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Campus</span>
                        <span class="meta-value">${course.campus}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Área</span>
                        <span class="meta-value">${course.area}</span>
                    </div>
                </div>
                
                <div class="course-interesse">
                    <input type="checkbox" id="course-${course.id}">
                    <label for="course-${course.id}">Tenho interesse neste curso</label>
                </div>
            </div>
        `;
        
        // Adiciona evento de clique para abrir modal
        courseCard.addEventListener('click', (e) => {
            if (!e.target.matches('input')) {
                openCourseModal(course);
            }
        });
        
        coursesContainer.appendChild(courseCard);
    });
}

// Função para abrir modal com detalhes do curso
function openCourseModal(course) {
    if (!modalCourseName || !modalCourseDetails) return;
    
    modalCourseName.textContent = course.name;
    modalCourseDetails.innerHTML = `
        <p><strong>Duração:</strong> ${course.duration}</p>
        <p><strong>Grau:</strong> ${course.degree}</p>
        <p><strong>Modalidade:</strong> ${course.modality}</p>
        <p><strong>Campus:</strong> ${course.campus}</p>
        <p><strong>Área:</strong> ${course.area}</p>
        <div class="course-options" style="margin-top: 20px;">
            <div class="course-option">
                <input type="checkbox" id="modal-course-${course.id}">
                <label for="modal-course-${course.id}">Tenho interesse neste curso</label>
            </div>
        </div>
    `;
    courseModal.style.display = 'flex';
}

// Função para fechar modal
function closeModal() {
    courseModal.style.display = 'none';
}

// Função para filtrar cursos
function filterCourses() {
    const selectedCampuses = Array.from(document.querySelectorAll('input[id^="campus-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'campus-sede') return 'Edifício Sede';
            if (id === 'campus-jesse') return 'Jessé Freire';
            if (id === 'campus-patio') return 'Pátio Brasil';
            return '';
        });
    
    const selectedModalities = Array.from(document.querySelectorAll('input[id^="modalidade-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'modalidade-presencial') return 'Presencial';
            if (id === 'modalidade-ead') return 'EAD';
            if (id === 'modalidade-semipresencial') return 'Semipresencial';
            return '';
        });
    
    const selectedAreas = Array.from(document.querySelectorAll('input[id^="area-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'area-saude') return 'Saúde';
            if (id === 'area-arquitetura') return 'Arquitetura, Design, Artes e Moda';
            if (id === 'area-comunicacao') return 'Comunicação';
            if (id === 'area-direito') return 'Direito, Relações Internacionais e Ciência Política';
            return '';
        });
    
    const selectedDegrees = Array.from(document.querySelectorAll('input[id^="grau-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'grau-licenciatura') return 'Licenciatura';
            if (id === 'grau-bacharelado') return 'Bacharelado';
            if (id === 'grau-tecnologico') return 'Tecnológico';
            return '';
        });
    
    const selectedDurations = Array.from(document.querySelectorAll('input[id^="duracao-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'duracao-2') return '2 semestres';
            if (id === 'duracao-4') return '4 semestres';
            if (id === 'duracao-5') return '5 semestres';
            if (id === 'duracao-8') return '8 semestres';
            if (id === 'duracao-10') return '10 semestres';
            return '';
        });
    
    // Aplica filtros
    let filteredCourses = courses.filter(course => {
        // Filtro por campus
        if (selectedCampuses.length > 0 && !selectedCampuses.includes(course.campus)) {
            return false;
        }
        
        // Filtro por modalidade
        if (selectedModalities.length > 0 && !selectedModalities.includes(course.modality)) {
            return false;
        }
        
        // Filtro por área
        if (selectedAreas.length > 0 && !selectedAreas.includes(course.area)) {
            return false;
        }
        
        // Filtro por grau
        if (selectedDegrees.length > 0 && !selectedDegrees.includes(course.degree)) {
            return false;
        }
        
        // Filtro por duração
        if (selectedDurations.length > 0 && !selectedDurations.includes(course.duration)) {
            return false;
        }
        
        return true;
    });
    
    // Atualiza contador
    const resultsCount = document.querySelector('.results-count');
    if (resultsCount) {
        resultsCount.textContent = `${filteredCourses.length} Cursos encontrados`;
    }
    
    // Ordena os cursos
    const sortValue = sortSelect ? sortSelect.value : 'relevance';
    if (sortValue === 'name') {
        filteredCourses.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === 'duration') {
        filteredCourses.sort((a, b) => {
            const aDuration = parseInt(a.duration);
            const bDuration = parseInt(b.duration);
            return aDuration - bDuration;
        });
    }
    
    // Renderiza cursos filtrados
    renderCourses(filteredCourses);
}

// Inicialização dos cursos
function initCourses() {
    if (!coursesContainer) return;
    
    // Renderiza todos os cursos inicialmente
    renderCourses(courses);
    
    // Adiciona eventos aos filtros
    if (filterCheckboxes.length > 0) {
        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', filterCourses);
        });
    }
    
    // Adiciona evento ao seletor de ordenação
    if (sortSelect) {
        sortSelect.addEventListener('change', filterCourses);
    }
    
    // Adiciona evento para fechar modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    // Fecha modal ao clicar fora dele
    if (courseModal) {
        window.addEventListener('click', (e) => {
            if (e.target === courseModal) {
                closeModal();
            }
        });
    }
}

// Inicializa os cursos quando a página carrega
document.addEventListener('DOMContentLoaded', initCourses); 