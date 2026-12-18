
const perguntas = [
    {
        emoji: "🦺",
        pergunta: "Qual é a principal função dos EPIs na indústria?",
        opcoes: [
            "Decorar o ambiente",
            "Proteger os trabalhadores",
            "Aumentar a velocidade das máquinas"
        ],
        correta: 1,
        explicacao: "Os EPIs protegem os trabalhadores contra riscos durante suas atividades."
    },

    {
        emoji: "⚙️",
        pergunta: "O que é manutenção preventiva?",
        opcoes: [
            "Consertar somente quando quebrar",
            "Trocar todas as máquinas",
            "Realizar verificações para evitar falhas"
        ],
        correta: 2,
        explicacao: "A manutenção preventiva ajuda a evitar problemas antes que aconteçam."
    },

    {
        emoji: "📦",
        pergunta: "Qual é a importância do controle de estoque?",
        opcoes: [
            "Evitar falta ou excesso de materiais",
            "Aumentar o desperdício",
            "Parar a produção"
        ],
        correta: 0,
        explicacao: "O controle de estoque organiza os materiais e evita desperdícios."
    },

    {
        emoji: "🔍",
        pergunta: "O que significa controle de qualidade?",
        opcoes: [
            "Produzir sem verificar",
            "Verificar se os produtos atendem aos padrões",
            "Fabricar mais rápido a qualquer custo"
        ],
        correta: 1,
        explicacao: "O controle de qualidade verifica se os produtos estão dentro dos padrões exigidos."
    },

    {
        emoji: "♻️",
        pergunta: "Qual atitude ajuda a tornar uma indústria sustentável?",
        opcoes: [
            "Desperdiçar água",
            "Aumentar a poluição",
            "Reciclar materiais e economizar recursos"
        ],
        correta: 2,
        explicacao: "A sustentabilidade busca reduzir impactos ambientais e utilizar recursos com responsabilidade."
    }
];

let atual = 0;
let pontuacao = 0;
let respondeu = false;

function iniciarJogo() {

    document.getElementById("inicio").classList.add("escondido");
    document.getElementById("jogo").classList.remove("escondido");

    atual = 0;
    pontuacao = 0;

    mostrarPergunta();
}

function mostrarPergunta() {

    respondeu = false;

    const p = perguntas[atual];

    document.getElementById("fase").textContent =
        `Fase ${atual + 1}/5`;

    document.getElementById("pontos").textContent =
        `⭐ ${pontuacao} pontos`;

    document.getElementById("barra").style.width =
        `${(atual / perguntas.length) * 100}%`;

    document.getElementById("emoji").textContent = p.emoji;
    document.getElementById("pergunta").textContent = p.pergunta;

    document.getElementById("feedback").textContent = "";

    document.getElementById("proximo").classList.add("escondido");

    const opcoes = document.getElementById("opcoes");
    opcoes.innerHTML = "";

    p.opcoes.forEach((opcao, indice) => {

        const botao = document.createElement("button");

        botao.className = "opcao";
        botao.textContent = opcao;

        botao.onclick = () => verificarResposta(indice, botao);

        opcoes.appendChild(botao);

    });
}

function verificarResposta(indice, botao) {

    if (respondeu) return;

    respondeu = true;

    const p = perguntas[atual];
    const botoes = document.querySelectorAll(".opcao");

    botoes.forEach(b => b.disabled = true);

    if (indice === p.correta) {

        pontuacao += 10;

        botao.classList.add("correta");

        document.getElementById("feedback").textContent =
            "✅ Muito bem! Você acertou! " + p.explicacao;

    } else {

        botao.classList.add("errada");

        botoes[p.correta].classList.add("correta");

        document.getElementById("feedback").textContent =
            "❌ Não foi dessa vez! " + p.explicacao;

    }

    document.getElementById("pontos").textContent =
        `⭐ ${pontuacao} pontos`;

    document.getElementById("proximo").classList.remove("escondido");
}

function proximaPergunta() {

    atual++;

    if (atual < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizarJogo();
    }
}

function finalizarJogo() {

    document.getElementById("jogo").classList.add("escondido");
    document.getElementById("final").classList.remove("escondido");

    document.getElementById("barra").style.width = "100%";

    document.getElementById("resultado").textContent =
        `⭐ ${pontuacao} / 50 pontos`;

    let mensagem = "";

    if (pontuacao === 50) {
        mensagem = "🏆 Excelente! Você é um especialista industrial!";
    } else if (pontuacao >= 30) {
        mensagem = "👏 Muito bem! Você conhece bastante sobre a indústria!";
    } else {
        mensagem = "💡 Continue aprendendo! Você pode melhorar sua pontuação!";
    }

    document.getElementById("mensagem").textContent = mensagem;
}

function reiniciar() {

    document.getElementById("final").classList.add("escondido");
    document.getElementById("inicio").classList.remove("escondido");
}