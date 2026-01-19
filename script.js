// Convite Digital - Bolofofos

document.addEventListener('DOMContentLoaded', function() {

    // === AUDIO ===
    const musica = document.getElementById('musica');
    const btnSom = document.getElementById('btn-som');
    const somIcon = btnSom.querySelector('.som-icon');
    let musicaTocando = false;

    // Tenta tocar automaticamente
    musica.play().then(() => {
        // Autoplay funcionou
        musicaTocando = true;
        btnSom.classList.add('playing');
        somIcon.textContent = '🔊';
    }).catch(() => {
        // Autoplay bloqueado - precisa de interação
        musicaTocando = false;
    });

    // Clique em qualquer lugar da tela para tocar (primeira vez)
    function iniciarMusica() {
        if (!musicaTocando) {
            musica.play().then(() => {
                musicaTocando = true;
                btnSom.classList.add('playing');
                somIcon.textContent = '🔊';
                document.removeEventListener('click', iniciarMusica);
            });
        }
    }
    document.addEventListener('click', iniciarMusica);

    // Botão para silenciar/ativar
    btnSom.addEventListener('click', function(e) {
        e.stopPropagation();

        if (!musicaTocando) {
            // Primeira vez - inicia a música
            musica.play().then(() => {
                musicaTocando = true;
                btnSom.classList.add('playing');
                somIcon.textContent = '🔊';
            });
        } else {
            // Alterna mute
            musica.muted = !musica.muted;
            if (musica.muted) {
                btnSom.classList.add('muted');
                somIcon.textContent = '🔇';
            } else {
                btnSom.classList.remove('muted');
                somIcon.textContent = '🔊';
            }
        }
    });


    // === NUVENS DE FUNDO ===
    const nuvensContainer = document.getElementById('nuvens-container');

    function criarNuvens() {
        const quantidadeNuvens = 8;

        for (let i = 0; i < quantidadeNuvens; i++) {
            const nuvem = document.createElement('img');
            nuvem.src = 'imagens/nuvem.png';
            nuvem.alt = 'Nuvem';
            nuvem.className = 'nuvem-bg';

            // Tamanho aleatório (80px a 250px)
            const tamanho = 80 + Math.random() * 170;
            nuvem.style.width = tamanho + 'px';

            // Posição aleatória
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            nuvem.style.left = posX + '%';
            nuvem.style.top = posY + '%';

            // Blur aleatório (2px a 6px)
            const blur = 2 + Math.random() * 4;
            nuvem.style.filter = `blur(${blur}px)`;

            // Opacidade aleatória (0.2 a 0.5)
            const opacidade = 0.2 + Math.random() * 0.3;
            nuvem.style.opacity = opacidade;

            nuvensContainer.appendChild(nuvem);
        }
    }

    criarNuvens();


    // === CONTADOR REGRESSIVO ===
    const dataFesta = new Date('2026-03-08T16:00:00').getTime();

    function atualizarContador() {
        const agora = new Date().getTime();
        const diferenca = dataFesta - agora;

        if (diferenca > 0) {
            const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
            const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

            document.getElementById('dias').textContent = dias.toString().padStart(2, '0');
            document.getElementById('horas').textContent = horas.toString().padStart(2, '0');
            document.getElementById('minutos').textContent = minutos.toString().padStart(2, '0');
            document.getElementById('segundos').textContent = segundos.toString().padStart(2, '0');
        } else {
            document.getElementById('dias').textContent = '00';
            document.getElementById('horas').textContent = '00';
            document.getElementById('minutos').textContent = '00';
            document.getElementById('segundos').textContent = '00';
            document.querySelector('.contador-titulo').textContent = 'A festa chegou!';
        }
    }

    atualizarContador();
    setInterval(atualizarContador, 1000);


    // === POLVOS SUBINDO ===
    const polvoContainer = document.getElementById('polvo-container');

    function criarPolvo() {
        const wrapper = document.createElement('div');
        wrapper.className = 'polvo-wrapper';

        // Posição horizontal aleatória
        const posX = Math.random() * (window.innerWidth - 60);
        wrapper.style.left = posX + 'px';

        // Tamanho aleatório (40px a 80px)
        const tamanho = 40 + Math.random() * 40;
        wrapper.style.width = tamanho + 'px';

        // Duração aleatória (6s a 12s)
        const duracao = 6 + Math.random() * 6;
        wrapper.style.animationDuration = duracao + 's';

        // Criar as duas imagens do polvo
        const polvo1 = document.createElement('img');
        polvo1.src = 'imagens/polvo-1.png';
        polvo1.alt = 'Polvo';
        polvo1.className = 'polvo polvo-1';

        const polvo2 = document.createElement('img');
        polvo2.src = 'imagens/polvo-2.png';
        polvo2.alt = 'Polvo';
        polvo2.className = 'polvo polvo-2';

        wrapper.appendChild(polvo1);
        wrapper.appendChild(polvo2);
        polvoContainer.appendChild(wrapper);

        // Remover após a animação
        setTimeout(() => {
            wrapper.remove();
        }, duracao * 1000);
    }

    // Criar polvos iniciais
    for (let i = 0; i < 3; i++) {
        setTimeout(() => criarPolvo(), i * 1000);
    }

    // Criar novos polvos periodicamente
    setInterval(criarPolvo, 2500);


    // === BOTÕES ===
    const btnConfirmar = document.querySelector('.btn-confirmar');
    if (btnConfirmar) {
        btnConfirmar.addEventListener('click', function() {
            // Adicione aqui o link do formulário de confirmação
            // window.location.href = 'SEU_LINK_AQUI';
            alert('Em breve você poderá confirmar sua presença!');
        });
    }

    const btnInfo = document.querySelector('.btn-info');
    if (btnInfo) {
        btnInfo.addEventListener('click', function() {
            // Adicione aqui o link ou modal com informações
            alert('Informações importantes serão adicionadas em breve!');
        });
    }

    const btnCuriosidades = document.querySelector('.btn-curiosidades');
    if (btnCuriosidades) {
        btnCuriosidades.addEventListener('click', function() {
            // Adicione aqui o link ou modal com curiosidades
            alert('Curiosidades sobre os Bolofofos em breve!');
        });
    }
});
