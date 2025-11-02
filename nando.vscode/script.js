const botoes = document.querySelectorAll('.btn-proximo');

botoes.forEach(botao => {
    botao.addEventListener('click', function() {
        const atual = document.querySelector('.ativo');
        const proximoId = 'passo-' + this.getAttribute('data-proximo');

        atual.classList.remove('ativo');
        document.getElementById(proximoId).classList.add('ativo');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
