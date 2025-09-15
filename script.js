document.addEventListener('DOMContentLoaded', function(){
    const BotaoDeAcessibilidade = document.getElementById('Botao-Acessibilidade');
    const OpcoesDeAcessibilidade = document.getElementById('Opcoes-Acessibilidade');

    botaoAcessibilidade.addEventListener('click', function(){
        BotaodeDeAcessibilidade.classList.toggle('rotacao-botao')
        OpcoesDeAcessibilidade.classList.toggle('apresenta-lista')

        const botaoSelecionado = BotaoDeAcessibilidade.getAttribute('aria-expandeded') === 'true';
        BotaoDeAcessibilidade.setAttribute('aria-expanded',!botaoSelecionado)
         })

    const aumentaFonteBotao = document.getElementById('Aumentar-Fonte');
    const diminuiFonteBotao = document.getElementById('Diminuir-Fonte');
    
    const alternaContraste = document.getElementById('Alterna-Contraste');

   let tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click', function(){
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })
    diminuiFonteBotao.addEventListener("click", function(){
        tamanhoAtualFonte -= 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`
    })

    alternaContraste.addEventListener('click',function(){
        document.body.classList.toggle('alto-contraste')
    })
})

scrollReveal().reveal('#inicio',{delay: 500});
scrollReveal().reveal('#tropicalia',{delay: 500});
scrollReveal().reveal('#galeria',{delay: 500});
scrollReveal().reveal('#contato',{delay: 500});