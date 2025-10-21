document.addEventListener('DOMContentLoaded', () => {

    // --- VARIÁVEIS GERAIS ---
    const body = document.body;
    const navLinks = document.querySelectorAll('.menu-link'); // Links de navegação
    const header = document.getElementById('header-fixo');
    
    // Variáveis de Tema (IDs dos botões)
    const lightThemeBtn = document.getElementById('light-theme-btn');
    const darkThemeBtn = document.getElementById('dark-theme-btn');


    // LÓGICA DE TEMA CLARO/ESCURO
    const applyTheme = (mode) => {
        if (mode === 'claro') {
            body.classList.add('tema-claro');
            localStorage.setItem('theme', 'claro');
        } else {
            body.classList.remove('tema-claro');
            localStorage.setItem('theme', 'escuro');
        }
    };
    
    // Inicializa o tema salvo ou padrão
    const savedTheme = localStorage.getItem('theme') || 'escuro';
    applyTheme(savedTheme);

    // Event listeners para os botões de tema 
    [lightThemeBtn, darkThemeBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                applyTheme(btn.dataset.theme); 
            });
        }
    });


    // LÓGICA DE MARCAR LINK ATIVO
    
    let currentPage = window.location.pathname.split('/').pop();
    
    // Define a página padrão se estiver na raiz
    if (currentPage === '' || currentPage === 'index.html') {
        currentPage = 'sobre.html'; // Define a página padrão
    }
    
    navLinks.forEach(link => {
        link.classList.remove('ativo'); 
        
        // Verifica se o href do link corresponde ao nome do arquivo atual
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('ativo');
        }
    });

    
    // AJUSTE DE PADDING PARA HEADER FIXO
    
    if (header) {
        const headerHeight = header.offsetHeight; 
        body.style.paddingTop = `${headerHeight}px`;
    }

    
    // Garante que o body e a seção ativa não estejam escondidos inicialmente
    try {
        document.documentElement.style.visibility = 'visible';
        document.body.style.display = document.body.style.display || 'block';
        document.body.style.visibility = 'visible';
    } catch (e) { /* noop */ }

});