// Dados dos cursos de pós-graduação
const posCourses = [
    {
        id: 1,
        name: "Direito Empresarial",
        duration: "18 meses",
        type: "Especialização",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Direito",
        icon: "⚖️",
        image: "img/pos/direito-empresarial.jpg",
        cardClass: ""
    },
    {
        id: 2,
        name: "MBA em Gestão de Projetos",
        duration: "18 meses",
        type: "MBA",
        modality: "Semipresencial",
        campus: "Jessé Freire",
        area: "Gestão e Negócios",
        icon: "📊",
        image: "img/pos/gestao-projetos.jpg",
        cardClass: "mba-card"
    },
    {
        id: 3,
        name: "Odontologia Estética",
        duration: "12 meses",
        type: "Especialização",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Saúde",
        icon: "🦷",
        image: "img/pos/odontologia-estetica.jpg",
        cardClass: ""
    },
    {
        id: 4,
        name: "Enfermagem em UTI",
        duration: "15 meses",
        type: "Especialização",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Saúde",
        icon: "💊",
        image: "img/pos/enfermagem-uti.jpg",
        cardClass: ""
    },
    {
        id: 5,
        name: "Mestrado em Educação",
        duration: "24 meses",
        type: "Mestrado",
        modality: "Presencial",
        campus: "Jessé Freire",
        area: "Educação",
        icon: "🎓",
        image: "img/pos/mestrado-educacao.jpg",
        cardClass: "mestrado-card"
    },
    {
        id: 6,
        name: "Marketing Digital",
        duration: "12 meses",
        type: "Especialização",
        modality: "EAD",
        campus: "EAD",
        area: "Gestão e Negócios",
        icon: "📱",
        image: "img/pos/marketing-digital.jpg",
        cardClass: ""
    },
    {
        id: 7,
        name: "Gestão Financeira",
        duration: "15 meses",
        type: "MBA",
        modality: "Semipresencial",
        campus: "Pátio Brasil",
        area: "Gestão e Negócios",
        icon: "💰",
        image: "img/pos/gestao-financeira.jpg",
        cardClass: "mba-card"
    },
    {
        id: 8,
        name: "Data Science",
        duration: "18 meses",
        type: "Especialização",
        modality: "EAD",
        campus: "EAD",
        area: "Tecnologia",
        icon: "📈",
        image: "img/pos/data-science.jpg",
        cardClass: ""
    },
    {
        id: 9,
        name: "Psicologia Organizacional",
        duration: "12 meses",
        type: "Especialização",
        modality: "Presencial",
        campus: "Jessé Freire",
        area: "Gestão e Negócios",
        icon: "🧠",
        image: "img/pos/psicologia-organizacional.jpg",
        cardClass: ""
    },
    {
        id: 10,
        name: "Arquitetura Sustentável",
        duration: "18 meses",
        type: "Especialização",
        modality: "Presencial",
        campus: "Edifício Sede",
        area: "Arquitetura",
        icon: "🏗️",
        image: "img/pos/arquitetura-sustentavel.jpg",
        cardClass: ""
    }
];

// Elementos DOM para pós-graduação
const posCoursesContainer = document.getElementById('pos-courses-container');
const posCourseModal = document.getElementById('pos-course-modal');
const posModalCourseName = document.getElementById('pos-modal-course-name');
const posModalCourseDetails = document.getElementById('pos-modal-course-details');
const posCloseModalBtn = document.getElementById('pos-close-modal');
const posSortSelect = document.getElementById('pos-sort-by');
const posFilterCheckboxes = document.querySelectorAll('.filters input');

// Função para renderizar os cursos de pós-graduação
function renderPosCourses(coursesToRender) {
    if (!posCoursesContainer) return;
    
    posCoursesContainer.innerHTML = '';
    
    if (coursesToRender.length === 0) {
        posCoursesContainer.innerHTML = '<p class="no-courses">Nenhum curso de pós-graduação encontrado com os filtros selecionados.</p>';
        return;
    }
    
    coursesToRender.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = `course-card ${course.cardClass || ''}`;
        courseCard.innerHTML = `
            <div class="course-image">
                <!-- Imagem do curso - substitua pelo caminho real da imagem -->
                <div class="icon-placeholder">${course.icon}</div>
                <!-- <img src="${course.image}" alt="${course.name}" /> -->
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.name}</h3>
                <span class="pos-course-type">${course.type}</span>
                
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
                    <input type="checkbox" id="pos-course-${course.id}">
                    <label for="pos-course-${course.id}">Tenho interesse neste curso</label>
                </div>
            </div>
        `;
        
        // Adiciona evento de clique para abrir modal
        courseCard.addEventListener('click', (e) => {
            if (!e.target.matches('input')) {
                openPosCourseModal(course);
            }
        });
        
        posCoursesContainer.appendChild(courseCard);
    });
}

// Função para abrir modal com detalhes do curso de pós-graduação
function openPosCourseModal(course) {
    if (!posModalCourseName || !posModalCourseDetails) return;
    
    posModalCourseName.textContent = course.name;
    posModalCourseDetails.innerHTML = `
        <p><strong>Duração:</strong> ${course.duration}</p>
        <p><strong>Tipo:</strong> ${course.type}</p>
        <p><strong>Modalidade:</strong> ${course.modality}</p>
        <p><strong>Campus:</strong> ${course.campus}</p>
        <p><strong>Área:</strong> ${course.area}</p>
        <div class="course-options" style="margin-top: 20px;">
            <div class="course-option">
                <input type="checkbox" id="pos-modal-course-${course.id}">
                <label for="pos-modal-course-${course.id}">Tenho interesse neste curso</label>
            </div>
        </div>
    `;
    posCourseModal.style.display = 'flex';
}

// Função para fechar modal de pós-graduação
function closePosModal() {
    posCourseModal.style.display = 'none';
}

// Função para filtrar cursos de pós-graduação
function filterPosCourses() {
    const selectedCampuses = Array.from(document.querySelectorAll('input[id^="pos-campus-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'pos-campus-sede') return 'Edifício Sede';
            if (id === 'pos-campus-jesse') return 'Jessé Freire';
            if (id === 'pos-campus-patio') return 'Pátio Brasil';
            return '';
        });
    
    const selectedModalities = Array.from(document.querySelectorAll('input[id^="pos-modalidade-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'pos-modalidade-presencial') return 'Presencial';
            if (id === 'pos-modalidade-ead') return 'EAD';
            if (id === 'pos-modalidade-semipresencial') return 'Semipresencial';
            return '';
        });
    
    const selectedAreas = Array.from(document.querySelectorAll('input[id^="pos-area-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'pos-area-saude') return 'Saúde';
            if (id === 'pos-area-gestao') return 'Gestão e Negócios';
            if (id === 'pos-area-tecnologia') return 'Tecnologia';
            if (id === 'pos-area-direito') return 'Direito';
            if (id === 'pos-area-educacao') return 'Educação';
            return '';
        });
    
    const selectedTypes = Array.from(document.querySelectorAll('input[id^="tipo-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'tipo-especializacao') return 'Especialização';
            if (id === 'tipo-mba') return 'MBA';
            if (id === 'tipo-mestrado') return 'Mestrado';
            if (id === 'tipo-doutorado') return 'Doutorado';
            return '';
        });
    
    const selectedDurations = Array.from(document.querySelectorAll('input[id^="pos-duracao-"]:checked'))
        .map(cb => {
            const id = cb.id;
            if (id === 'pos-duracao-6') return '6 meses';
            if (id === 'pos-duracao-12') return '12 meses';
            if (id === 'pos-duracao-18') return '18 meses';
            if (id === 'pos-duracao-24') return '24 meses';
            return '';
        });
    
    // Aplica filtros
    let filteredCourses = posCourses.filter(course => {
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
        
        // Filtro por tipo
        if (selectedTypes.length > 0 && !selectedTypes.includes(course.type)) {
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
        resultsCount.textContent = `${filteredCourses.length} Cursos de Pós-Graduação encontrados`;
    }
    
    // Ordena os cursos
    const sortValue = posSortSelect ? posSortSelect.value : 'relevance';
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
    renderPosCourses(filteredCourses);
}

// Inicialização dos cursos de pós-graduação
function initPosGraduacao() {
    if (!posCoursesContainer) return;
    
    // Renderiza todos os cursos inicialmente
    renderPosCourses(posCourses);
    
    // Adiciona eventos aos filtros
    if (posFilterCheckboxes.length > 0) {
        posFilterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', filterPosCourses);
        });
    }
    
    // Adiciona evento ao seletor de ordenação
    if (posSortSelect) {
        posSortSelect.addEventListener('change', filterPosCourses);
    }
    
    // Adiciona evento para fechar modal
    if (posCloseModalBtn) {
        posCloseModalBtn.addEventListener('click', closePosModal);
    }
    
    // Fecha modal ao clicar fora dele
    if (posCourseModal) {
        window.addEventListener('click', (e) => {
            if (e.target === posCourseModal) {
                closePosModal();
            }
        });
    }
}

// Inicializa os cursos de pós-graduação quando a página carrega
document.addEventListener('DOMContentLoaded', initPosGraduacao);