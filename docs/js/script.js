document.addEventListener('DOMContentLoaded', () => {
    // Seleciona as seções com classe 'card' e a lista do sumário
    const sections = document.querySelectorAll('.card');
    const tocList = document.getElementById('toc-list');

    // 1. Gera o sumário (Índice) dinamicamente com base nas seções
    sections.forEach(section => {
        const title = section.querySelector('h2').innerText;
        const id = section.id;
        
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${id}`;
        a.innerText = title;
        
        li.appendChild(a);
        tocList.appendChild(li);
    });

    // 2. Controla o destaque (classe 'active') no menu lateral durante o scroll
    window.addEventListener('scroll', () => {
        let current = '';
        
        // Verifica a posição de cada seção para ver qual está visível
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // O valor 60 é o ajuste do offset do scroll
            if (scrollY >= sectionTop - 60) {
                current = section.getAttribute('id');
            }
        });

        // Remove a classe 'active' de todos e adiciona no item atual
        document.querySelectorAll('.sidebar a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').substring(1) === current) {
                a.classList.add('active');
            }
        });
    });
});
