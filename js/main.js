// ============================================
// DADOS DOS CURSOS
// ============================================

const courses = [
    {
        id: 1,
        title: 'Como Criar Seu Primeiro Site',
        instructor: 'Tech Master',
        category: 'programacao',
        description: 'Aprenda a criar um site profissional do zero sem saber programar',
        fullDescription: 'Neste curso completo você vai aprender a criar um site profissional sem precisar saber programar. Passos simples e diretos para ter seu site no ar em poucas horas.',
        price: 67.90,
        originalPrice: 197.00,
        rating: 4.9,
        reviews: 342,
        emoji: '🌐',
        students: 8934,
        duration: '8 horas',
        level: 'Iniciante',
        syllabus: [
            'O que é um site e por que você precisa',
            'Escolhendo a plataforma certa',
            'Hospedagem e domínio',
            'Design básico passo a passo',
            'Adicionando conteúdo',
            'Otimizando para mobile',
            'Lançando seu site ao vivo'
        ]
    },
    {
        id: 2,
        title: 'De R$0 até R$500 em 20 Dias',
        instructor: 'Expert Vendas',
        category: 'negocio',
        description: 'Sistema prático para sua primeira venda e ganhar R$500 em 20 dias',
        fullDescription: 'Descubra o sistema passo a passo para fazer sua primeira venda e alcançar R$500 em apenas 20 dias. Método testado e comprovado por centenas de iniciantes.',
        price: 88.90,
        originalPrice: 227.00,
        rating: 4.8,
        reviews: 567,
        emoji: '💰',
        students: 12450,
        duration: '6 horas',
        level: 'Iniciante',
        syllabus: [
            'Identificando sua primeira oportunidade de ganho',
            'Criando ofertas irresistíveis',
            'Estratégia de divulgação grátis',
            'Como abrir conversas com clientes',
            'Fechando a venda com segurança',
            'Dia 20: Ação concreta para R$500',
            'Escalando seus ganhos depois'
        ]
    },
    {
        id: 3,
        title: 'Google Ads para Iniciantes',
        instructor: 'Digital Growth',
        category: 'marketing',
        description: 'Aprenda a criar campanhas de anúncios no Google que geram vendas',
        fullDescription: 'Domine o Google Ads mesmo sendo iniciante. Desde configuração até otimização de campanhas que realmente geram vendas e retorno.',
        price: 60.90,
        originalPrice: 187.00,
        rating: 4.7,
        reviews: 298,
        emoji: '🎯',
        students: 5643,
        duration: '7 horas',
        level: 'Iniciante',
        syllabus: [
            'Como funciona o Google Ads',
            'Tipos de campanhas disponíveis',
            'Criando sua primeira campanha',
            'Palavras-chave que convertem',
            'Estrutura de anúncios perfeita',
            'Budget e otimização',
            'Medindo resultados'
        ]
    },
    {
        id: 4,
        title: 'Criando Landing Pages que Vendem',
        instructor: 'Web Conversion',
        category: 'design',
        description: 'Crie páginas que fazem as pessoas comprar',
        fullDescription: 'Aprenda os segredos para criar landing pages que convertem visitantes em clientes. Estratégias de copywriting e design que funcionam.',
        price: 67.90,
        originalPrice: 197.00,
        rating: 4.9,
        reviews: 421,
        emoji: '📄',
        students: 7234,
        duration: '5 horas',
        level: 'Iniciante',
        syllabus: [
            'Psicologia do consumidor',
            'Estrutura de landing page vencedora',
            'Headlines que prendem',
            'Copy que converte',
            'Social proof e depoimentos',
            'Call to action irresistível',
            'Testes A/B para otimizar'
        ]
    },
    {
        id: 5,
        title: 'Social Media para Vendas',
        instructor: 'Social Expert',
        category: 'marketing',
        description: 'Vire seus seguidores em clientes usando redes sociais',
        fullDescription: 'Sistema completo para usar Instagram, TikTok e Facebook não apenas para seguidores, mas para VENDER. Estratégia passo a passo.',
        price: 55.30,
        originalPrice: 179.00,
        rating: 4.8,
        reviews: 589,
        emoji: '📱',
        students: 9876,
        duration: '9 horas',
        level: 'Iniciante',
        syllabus: [
            'Escolhendo a rede social certa',
            'Criando conteúdo que vende',
            'Stories e Reels para conversão',
            'Construindo comunidade engajada',
            'DM como ferramenta de vendas',
            'Anúncios direto nas redes',
            'Acompanhando métricas que importam'
        ]
    },
    {
        id: 6,
        title: 'Email Marketing Que Funciona',
        instructor: 'Email Pro',
        category: 'marketing',
        description: 'Ganhe dinheiro através de email marketing com fórmulas comprovadas',
        fullDescription: 'Domine email marketing: desde construir sua lista até vender através de emails. Fórmulas de subject lines e conteúdo que converte.',
        price: 46.90,
        originalPrice: 167.00,
        rating: 4.7,
        reviews: 334,
        emoji: '✉️',
        students: 4567,
        duration: '4 horas',
        level: 'Iniciante',
        syllabus: [
            'Construindo sua lista de emails',
            'Escolhendo a plataforma certa',
            'Emails que abrem (subject lines)',
            'Emails que vendem (copy)',
            'Sequências automáticas de venda',
            'Lead magnet irresistível',
            'Acompanhamento e otimização'
        ]
    },
    {
        id: 7,
        title: 'Copywriting para Conversão',
        instructor: 'Copy Master',
        category: 'negocio',
        description: 'Escreva textos que fazem as pessoas comprarem',
        fullDescription: 'Aprenda as técnicas de copywriting que os melhores vendedores usam. Palavras certas para converter visitantes em clientes.',
        price: 62.30,
        originalPrice: 189.00,
        rating: 4.9,
        reviews: 456,
        emoji: '✍️',
        students: 6234,
        duration: '6 horas',
        level: 'Intermediário',
        syllabus: [
            'Psicologia dos gatilhos de compra',
            'Estrutura do copy vencedor',
            'Headlines magnéticos',
            'Poder das histórias',
            'Objeções e como superá-las',
            'Call to action irresistível',
            'Copy para diferentes plataformas'
        ]
    },
    {
        id: 8,
        title: 'Mentalidade do Empreendedor Digital',
        instructor: 'Mindset Coach',
        category: 'negocio',
        description: 'Desenvolva a mentalidade certa para ter sucesso vendendo online',
        fullDescription: 'Sucesso não é só técnica. Aprenda os bloqueios mentais que impedem você de vender, técnicas de produtividade e disciplina.',
        price: 34.30,
        originalPrice: 149.00,
        rating: 4.8,
        reviews: 623,
        emoji: '🧠',
        students: 11234,
        duration: '5 horas',
        level: 'Iniciante',
        syllabus: [
            'Superando bloqueios mentais',
            'Confiança para vender',
            'Lidar com rejeições',
            'Produtividade para empreendedores',
            'Organização e planejamento',
            'Hábitos dos mais bem-sucedidos',
            'Resilência e persistência'
        ]
    }
];

// ============================================
// RENDERIZAR CURSOS EM DESTAQUE
// ============================================

function renderFeaturedCourses() {
    const grid = document.getElementById('featuredCoursesGrid');
    if (!grid) return;

    const featured = courses.slice(0, 3);
    grid.innerHTML = featured.map(course => createCourseCard(course)).join('');
    
    grid.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', function() {
            const courseId = this.dataset.courseId;
            window.location.href = `course-detail.html?id=${courseId}`;
        });
    });
}

// ============================================
// RENDERIZAR TODOS OS CURSOS
// ============================================

function renderAllCourses(filtered = courses) {
    const grid = document.getElementById('coursesGrid');
    const noResults = document.getElementById('noResults');
    
    if (!grid) return;

    if (filtered.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
    } else {
        grid.innerHTML = filtered.map(course => createCourseCard(course)).join('');
        noResults.style.display = 'none';
        
        grid.querySelectorAll('.course-card').forEach(card => {
            card.addEventListener('click', function() {
                const courseId = this.dataset.courseId;
                window.location.href = `course-detail.html?id=${courseId}`;
            });
        });
    }
}

// ============================================
// CRIAR CARD DO CURSO
// ============================================

function createCourseCard(course) {
    return `
        <div class="course-card" data-course-id="${course.id}">
            <div class="course-image">${course.emoji}</div>
            <div class="course-content">
                <span class="course-category">${course.category.toUpperCase()}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">Por ${course.instructor}</p>
                <p class="course-description">${course.description}</p>
                <div class="course-footer">
                    <div class="course-rating">
                        ${'⭐'.repeat(Math.floor(course.rating))} ${course.rating} (${course.reviews})
                    </div>
                    <div>
                        <span class="course-original-price">R$ ${course.originalPrice.toFixed(2)}</span>
                        <span class="course-price">R$ ${course.price.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// INICIALIZAR FILTROS
// ============================================

function initializeFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const searchFilter = document.getElementById('searchFilter');
    const priceValue = document.getElementById('priceValue');

    function applyFilters() {
        let filtered = courses.filter(course => {
            let match = true;

            // Filtro de categoria
            if (categoryFilter && categoryFilter.value) {
                match = match && course.category === categoryFilter.value;
            }

            // Filtro de preço
            if (priceFilter) {
                const maxPrice = parseFloat(priceFilter.value);
                match = match && course.price <= maxPrice;
            }

            // Filtro de busca
            if (searchFilter && searchFilter.value) {
                const searchTerm = searchFilter.value.toLowerCase();
                match = match && (
                    course.title.toLowerCase().includes(searchTerm) ||
                    course.instructor.toLowerCase().includes(searchTerm) ||
                    course.description.toLowerCase().includes(searchTerm)
                );
            }

            return match;
        });

        renderAllCourses(filtered);
    }

    if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if (priceFilter) {
        priceFilter.addEventListener('input', () => {
            if (priceValue) priceValue.textContent = `R$ ${priceFilter.value}`;
            applyFilters();
        });
    }
    if (searchFilter) searchFilter.addEventListener('input', applyFilters);
}

// ============================================
// RENDERIZAR DETALHE DO CURSO
// ============================================

function renderCourseDetail() {
    const params = new URLSearchParams(window.location.search);
    const courseId = parseInt(params.get('id'));
    const course = courses.find(c => c.id === courseId);

    if (!course) {
        document.getElementById('courseDetail').innerHTML = '<p>Curso não encontrado.</p>';
        return;
    }

    const container = document.getElementById('courseDetail');
    container.innerHTML = `
        <div class="course-detail-content">
            <div class="course-detail-header">
                <div class="course-detail-image">${course.emoji}</div>
                <div class="course-detail-info">
                    <h1>${course.title}</h1>
                    <div class="course-detail-instructor">
                        <div class="instructor-avatar">👨‍🏫</div>
                        <div>
                            <div><strong>${course.instructor}</strong></div>
                            <div style="font-size: 0.9rem; opacity: 0.8;">${course.duration}</div>
                        </div>
                    </div>
                    <div class="course-detail-rating">
                        ${'⭐'.repeat(Math.floor(course.rating))} ${course.rating} (${course.reviews} avaliações)
                    </div>
                    <div class="course-detail-price">
                        <del>R$ ${course.originalPrice.toFixed(2)}</del> R$ ${course.price.toFixed(2)}
                    </div>
                </div>
            </div>

            <div class="course-detail-body">
                <div class="course-description-full">
                    <h2>Sobre este curso</h2>
                    <p>${course.fullDescription}</p>

                    <h2>O que você aprenderá</h2>
                    <ul class="course-syllabus">
                        ${course.syllabus.map(item => `<li>${item}</li>`).join('')}
                    </ul>

                    <h2>Informações do Curso</h2>
                    <p><strong>Nível:</strong> ${course.level}</p>
                    <p><strong>Duração:</strong> ${course.duration}</p>
                    <p><strong>Alunos Inscritos:</strong> ${course.students.toLocaleString('pt-BR')}</p>
                    <p><strong>Categoria:</strong> ${course.category}</p>
                </div>

                <div class="course-detail-sidebar">
                    <h3>Resumo</h3>
                    <div class="course-stat">
                        <span>Duração</span>
                        <strong>${course.duration}</strong>
                    </div>
                    <div class="course-stat">
                        <span>Nível</span>
                        <strong>${course.level}</strong>
                    </div>
                    <div class="course-stat">
                        <span>Alunos</span>
                        <strong>${course.students.toLocaleString('pt-BR')}</strong>
                    </div>
                    <div class="course-stat">
                        <span>Avaliação</span>
                        <strong>${course.rating} ⭐</strong>
                    </div>
                    <button class="btn btn-primary" onclick="addToCart(${course.id}, '${course.title}', ${course.price})">Adicionar ao Carrinho</button>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// CARRINHO DE COMPRAS
// ============================================

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(courseId, title, price) {
    const cart = getCart();
    const existingItem = cart.find(item => item.courseId === courseId);

    if (!existingItem) {
        cart.push({ courseId, title, price });
        saveCart(cart);
        alert('Curso adicionado ao carrinho!');
    } else {
        alert('Este curso já está no seu carrinho!');
    }
}

function removeFromCart(courseId) {
    let cart = getCart();
    cart = cart.filter(item => item.courseId !== courseId);
    saveCart(cart);
    renderCart();
}

function updateCartCount() {
    const cart = getCart();
    const cartLink = document.querySelector('.cart-link');
    if (cartLink) {
        cartLink.textContent = `🛒 Carrinho (${cart.length})`;
    }
}

// ============================================
// NEWSLETTER
// ============================================

function setupNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Obrigado por se inscrever em nossa newsletter!');
            this.reset();
        });
    }
}

// ============================================
// INICIALIZAR PÁGINA
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Renderizar cursos em destaque na página inicial
    renderFeaturedCourses();

    // Renderizar todos os cursos e inicializar filtros
    if (document.getElementById('coursesGrid')) {
        renderAllCourses();
        initializeFilters();
    }

    // Renderizar detalhe do curso
    if (document.getElementById('courseDetail')) {
        renderCourseDetail();
    }

    // Setup Newsletter
    setupNewsletter();

    // Atualizar contagem do carrinho
    updateCartCount();
});
