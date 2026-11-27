const botao = document.getElementById('btn-comecar');
const mensagem = document.getElementById('mensagem-boas-vindas');

botao.addEventListener('click', function () {
    const aberta = mensagem.style.display === 'block';

    if (aberta) {
        mensagem.style.display = 'none';
        botao.textContent = 'Começar agora';
        botao.setAttribute('aria-expanded', 'false');
    } else {
        mensagem.style.display = 'block';
        botao.textContent = 'Fechar mensagem';
        botao.setAttribute('aria-expanded', 'true');
    }
});
