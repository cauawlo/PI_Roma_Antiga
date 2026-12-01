const perguntas = [
  {
    pergunta: "Qual era uma das principais funções das estradas romanas?",
    alternativas: [
      "Servir apenas para cerimônias religiosas",
      "Facilitar o transporte de pessoas, tropas e mercadorias",
      "Impedir a circulação entre as províncias",
      "Ligar somente pequenas aldeias",
    ],
    resposta: 1,
  },
  {
    pergunta:
      "A Via Ápia foi importante principalmente para a ligação de Roma com:",
    alternativas: [
      "A Gália",
      "O sul da Península Itálica",
      "A Bretanha",
      "A Hispânia",
    ],
    resposta: 1,
  },
  {
    pergunta:
      "Por que as rotas marítimas eram fundamentais para o comércio romano?",
    alternativas: [
      "Porque permitiam o transporte de grandes quantidades de mercadorias",
      "Porque substituíam todas as estradas",
      "Porque eram utilizadas apenas pelo exército",
      "Porque impediam o comércio terrestre",
    ],
    resposta: 0,
  },
  {
    pergunta:
      "Qual função estava diretamente relacionada à administração das províncias romanas?",
    alternativas: [
      "Arrecadação de tributos",
      "Produção de todas as mercadorias",
      "Construção exclusiva de templos",
      "Controle apenas das atividades religiosas",
    ],
    resposta: 0,
  },
  {
    pergunta:
      "Além da função militar, as estradas romanas contribuíam diretamente para:",
    alternativas: [
      "O isolamento das províncias",
      "A redução das cidades",
      "A circulação comercial e administrativa",
      "A proibição do comércio marítimo",
    ],
    resposta: 2,
  },
  {
    pergunta: "Qual era uma característica importante do Direito Romano?",
    alternativas: [
      "Ser utilizado apenas pelo exército",
      "Regular somente o comércio",
      "Ser exclusivamente religioso",
      "Organizar relações jurídicas e sociais por meio de leis",
    ],
    resposta: 3,
  },
  {
    pergunta:
      "Qual via romana conectava regiões dos Bálcãs ao sistema de circulação oriental?",
    alternativas: ["Via Aurélia", "Via Cássia", "Via Egnácia", "Via Flamínia"],
    resposta: 2,
  },
  {
    pergunta: "Por que a moeda favorecia a expansão do comércio romano?",
    alternativas: [
      "Facilitava pagamentos e transações comerciais",
      "Eliminava a necessidade de mercadorias",
      "Era utilizada exclusivamente pelos soldados",
      "Impedía o comércio entre províncias",
    ],
    resposta: 0,
  },
  {
    pergunta:
      "A integração territorial romana dependia principalmente da combinação entre:",
    alternativas: [
      "Religião, isolamento e agricultura",
      "Portos, muralhas e ausência de leis",
      "Estradas, administração e forças militares",
      "Exército, templos e proibição comercial",
    ],
    resposta: 2,
  },
  {
    pergunta:
      "Qual alternativa melhor explica a importância das vias romanas para o Império?",
    alternativas: [
      "Tinham função exclusivamente militar",
      "Eram utilizadas somente dentro da cidade de Roma",
      "Serviam principalmente para cerimônias públicas",
      "Permitiam a circulação de pessoas, mercadorias, informações e tropas",
    ],
    resposta: 3,
  },
];

let atual = 0;
let pontos = 0;

function mostrarPergunta() {
  document.getElementById("pergunta").textContent = perguntas[atual].pergunta;

  document.getElementById("numero-questao").textContent =
    "QUESTÃO " + (atual + 1) + " DE " + perguntas.length;

  document.getElementById("pontuacao").textContent = "PONTOS: " + pontos;

  let alternativas = document.getElementById("alternativas");
  alternativas.innerHTML = "";

  for (let i = 0; i < perguntas[atual].alternativas.length; i++) {
    let botao = document.createElement("button");

    botao.textContent = perguntas[atual].alternativas[i];
    botao.className = "alternativa";

    botao.onclick = function () {
      let botoes = document.querySelectorAll(".alternativa");

      for (let j = 0; j < botoes.length; j++) {
        botoes[j].disabled = true;
      }

      if (i === perguntas[atual].resposta) {
        botao.classList.add("correta");
        pontos++;
      } else {
        botao.classList.add("errada");
        botoes[perguntas[atual].resposta].classList.add("correta");
      }

      document.getElementById("pontuacao").textContent = "PONTOS: " + pontos;
    };

    alternativas.appendChild(botao);
  }
}

document.getElementById("proximo").onclick = function () {
  atual++;

  if (atual < perguntas.length) {
    mostrarPergunta();
  } else {
    document.getElementById("quiz-conteudo").style.display = "none";
    document.getElementById("proximo").style.display = "none";
    document.getElementById("resultado").style.display = "block";

    document.getElementById("pontuacao-final").textContent =
      pontos + " de " + perguntas.length + " pontos";

    if (pontos >= 8) {
      document.getElementById("mensagem-final").textContent =
        "Excelente domínio dos conteúdos.";
    } else if (pontos >= 5) {
      document.getElementById("mensagem-final").textContent =
        "Bom conhecimento, mas alguns conteúdos podem ser revisados.";
    } else {
      document.getElementById("mensagem-final").textContent =
        "Revise os conteúdos e tente novamente.";
    }
  }
};

document.getElementById("reiniciar").onclick = function () {
  atual = 0;
  pontos = 0;

  document.getElementById("quiz-conteudo").style.display = "block";
  document.getElementById("proximo").style.display = "block";
  document.getElementById("resultado").style.display = "none";

  mostrarPergunta();
};

mostrarPergunta();

/*==*/


function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

function irParaOutroSite() {
  window.location.href = "https://www.google.com";
}
