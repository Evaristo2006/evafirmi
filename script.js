// Smooth scroll com ajuste para navbar fixa
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Fechar menu hambúrguer após clicar
            const navMenu = document.getElementById('nav-menu');
            const menuHamburguer = document.getElementById('menu-hamburguer');
            if (navMenu) navMenu.classList.remove('ativo');
            if (menuHamburguer) menuHamburguer.classList.remove('ativo');
        }
    });
});

// ========== MENU HAMBÚRGUER ==========
const menuHamburguer = document.getElementById('menu-hamburguer');
const navMenu = document.getElementById('nav-menu');

if (menuHamburguer && navMenu) {
    menuHamburguer.addEventListener('click', () => {
        menuHamburguer.classList.toggle('ativo');
        navMenu.classList.toggle('ativo');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuHamburguer.classList.remove('ativo');
            navMenu.classList.remove('ativo');
        });
    });
} else {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (menuHamburguer) menuHamburguer.classList.remove('ativo');
            if (navMenu) navMenu.classList.remove('ativo');
        });
    });
}

// Animação ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.habilidade-card, .experiencia-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Animar projeto-cards ao scroll
document.querySelectorAll('.projeto-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Highlight do menu ao scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.style.color = 'var(--dark)');
            const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (activeLink) activeLink.style.color = 'var(--primary)';
        }
    });
});

// ========== MODAL PROJETOS ==========
const projetos = {
    1: {
        titulo: 'App de Doações',
        imagem: 'https://media.licdn.com/dms/image/v2/D4D22AQHJZZczLWqd4Q/feedshare-shrink_480/B4DZlhgEh4JMAc-/0/1758277424029?e=1780531200&v=beta&t=t6EO-3nmyTFJfkmzPRcigEV64JSUGhEUWU7Pmh6ChJ0',
        descricao: 'Aplicativo mobile desenvolvido com React Native + Expo para gerenciar doações. O app inclui autenticação de usuários, cadastro de doações por categorias, integração com backend Laravel e interface intuitiva focada em experiência do usuário.',
        tags: ['React Native', 'Expo', 'Laravel', 'MySQL', 'Mobile']
    },
    2: {
        titulo: 'Sistema de Gestão de Produtos',
        imagem: 'image.png',
        descricao: 'Plataforma completa para gestão de produtos e catálogo online. Implementei catálogo interativo com nome, descrição, preço e imagens, além de painel administrativo com funcionalidades de cadastro, edição e exclusão de produtos.',
        tags: ['Laravel', 'Angular','Admin Panel']
    },
    3: {
        titulo: 'restaurante',
        imagem: 'ali.png',
        descricao: 'Sistema de gerenciamento para restaurante, desenvolvido com Laravel e React. O projeto inclui funcionalidades de cadastro de pratos, gerenciamento de pedidos, controle de estoque e painel administrativo para facilitar a operação do restaurante.',
        tags: ['Tecnologia', 'laravel', 'react', 'restaurante']
    }
};

const modal = document.getElementById('modal-projetos');
const modalFechar = document.getElementById('modal-fechar');

// Abrir modal
document.querySelectorAll('[data-project]').forEach(btn => {
    btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-project');
        const projeto = projetos[projectId];
        
        if (projeto) {
            document.getElementById('modal-imagem').src = projeto.imagem;
            document.getElementById('modal-titulo').textContent = projeto.titulo;
            document.getElementById('modal-descricao').textContent = projeto.descricao;
            
            const tagsContainer = document.getElementById('modal-tags');
            tagsContainer.innerHTML = projeto.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            
            modal.classList.add('ativo');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Fechar modal
modalFechar.addEventListener('click', () => {
    modal.classList.remove('ativo');
    document.body.style.overflow = 'auto';
});

// Fechar modal ao clicar fora
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('ativo');
        document.body.style.overflow = 'auto';
    }
});

// Fechar modal com tecla Esc
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('ativo')) {
        modal.classList.remove('ativo');
        document.body.style.overflow = 'auto';
    }
});

// ========== MODAL CV ==========
const modalCv = document.getElementById('modal-cv');
const modalCvFechar = document.getElementById('modal-cv-fechar');
const btnCv = document.getElementById('btn-cv');

if (modalCv && modalCvFechar && btnCv) {
    // Abrir modal CV
    btnCv.addEventListener('click', () => {
        modalCv.classList.add('ativo');
        document.body.style.overflow = 'hidden';
    });

    // Fechar modal CV
    modalCvFechar.addEventListener('click', () => {
        modalCv.classList.remove('ativo');
        document.body.style.overflow = 'auto';
    });

    // Fechar modal CV ao clicar fora
    modalCv.addEventListener('click', (e) => {
        if (e.target === modalCv) {
            modalCv.classList.remove('ativo');
            document.body.style.overflow = 'auto';
        }
    });

    // Fechar modal CV com tecla Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalCv.classList.contains('ativo')) {
            modalCv.classList.remove('ativo');
            document.body.style.overflow = 'auto';
        }
    });
}
