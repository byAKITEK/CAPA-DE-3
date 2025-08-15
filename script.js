document.addEventListener('DOMContentLoaded', () => {
    // Elementos de acessibilidade
    const botaoAcessibilidade = document.getElementById('botao-acessibilidade');
    const listaAcessibilidade = document.getElementById('opcoes-acessibilidade');
    const botaoAumentarFonte = document.getElementById('aumentar-fonte');
    const botaoDiminuirFonte = document.getElementById('diminuir-fonte');
    const botaoContraste = document.getElementById('alterna-contraste');

    // Estado da fonte
    let tamanhoFonte = 1;
    const MIN_FONTE = 0.7;
    const MAX_FONTE = 2;

    /**

        }
    };

    /**
     * Diminui o tamanho da fonte, respeitando o limite mínimo.
     */
    const diminuirFonte = () => {
        if (tamanhoFonte > MIN_FONTE) {
            tamanhoFonte -= 0.1;
            atualizarFonte();
        }
    };

    /**
     * Aplica o tamanho atual da fonte ao corpo da página.
     */
    const atualizarFonte = () => {
        document.body.style.fontSize = `${tamanhoFonte.toFixed(1)}rem`;
    };

    // Eventos
    botaoContraste.addEventListener('click', alternarContraste);
    botaoAcessibilidade.addEventListener('click', alternarMenuAcessibilidade);
    botaoAumentarFonte.addEventListener('click', aumentarFonte);
    botaoDiminuirFonte.addEventListener('click', diminuirFonte);
});

document.addEventListener('DOMContentLoaded', function () {
    const acessibilidadeBotao = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');
    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const alternaContraste = document.getElementById('alterna-contraste');
  
    // Mostrar/ocultar menu de acessibilidade
    acessibilidadeBotao.addEventListener('click', function () {
      opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    });
  
    // Alternar alto contraste
    alternaContraste.addEventListener('click', function () {
      document.body.classList.toggle('alto-contraste');
    });
  
    // Aumentar e diminuir fonte
    let tamanhoAtualFonte = 1; // 1rem
    aumentaFonteBotao.addEventListener('click', function () {
      tamanhoAtualFonte += 0.1;
      document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
    });
  
    diminuiFonteBotao.addEventListener('click', function () {
      tamanhoAtualFonte = Math.max(0.5, tamanhoAtualFonte - 0.1); // evita ficar muito pequeno
      document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
    });
  });
  

