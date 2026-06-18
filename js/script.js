    const boton = document.getElementById('btnTema');
    const root = document.documentElement;
    
    // Cargar preferencia guardada
    if (localStorage.getItem('tema') === 'oscuro') {
        root.classList.add('dark');
        boton.textContent = 'Modo Claro';
        boton.setAttribute('aria-pressed', 'true');
    } else {
        boton.setAttribute('aria-pressed', 'false');
    }
    
    // Alternar y guardar
    boton.addEventListener('click', () => {
        root.classList.toggle('dark');
        const esOscuro = root.classList.contains('dark');
        localStorage.setItem('tema', esOscuro ? 'oscuro' : 'claro');
        boton.textContent = esOscuro ? 'Modo Claro' : 'Modo Oscuro';
        boton.setAttribute('aria-pressed', esOscuro ? 'true' : 'false');
    });
    