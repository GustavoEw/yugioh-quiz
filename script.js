const scenarios = [
  {
    mode: "BÁSICO • CONDIÇÃO",
    image: "assets/scenarios/cenario_1.png",
    note: "O oponente NÃO controla monstros.",
    question: "POSSO ATIVAR ESTA CARTA?",
    description: "Observe a situação e leia a carta com atenção.",
    choices: ["✅ SIM, POSSO ATIVAR", "❌ NÃO POSSO ATIVAR"],
    correctIndex: 1,
    feedbackTitle: "Resposta: Não",
    feedback: "Você não pode ativar, porque a condição da carta não foi cumprida."
  },
  {
    mode: "BÁSICO • CUSTO",
    image: "assets/scenarios/cenario_2.png",
    note: "O oponente controla 1 monstro, mas você não tem cartas na mão.",
    question: "POSSO ATIVAR ESTA CARTA?",
    description: "Agora a condição foi cumprida. Pense no custo.",
    choices: ["✅ SIM, POSSO ATIVAR", "❌ NÃO POSSO ATIVAR"],
    correctIndex: 1,
    feedbackTitle: "Resposta: Não",
    feedback: "Mesmo com a condição cumprida, você ainda precisa conseguir pagar o custo."
  },
  {
    mode: "BÁSICO • ATIVAÇÃO CORRETA",
    image: "assets/scenarios/cenario_3.png",
    note: "Tudo necessário está disponível.",
    question: "POSSO ATIVAR ESTA CARTA?",
    description: "Condição e custo estão corretos.",
    choices: ["✅ SIM, POSSO ATIVAR", "❌ NÃO POSSO ATIVAR"],
    correctIndex: 0,
    feedbackTitle: "Resposta: Sim",
    feedback: "Aqui você pode ativar. A condição foi cumprida e você consegue pagar o custo."
  }
];

let current = 0;
let answered = false;

const modeText = document.getElementById("modeText");
const countText = document.getElementById("countText");
const scenarioImage = document.getElementById("scenarioImage");
const scenarioNote = document.getElementById("scenarioNote");
const questionText = document.getElementById("questionText");
const descText = document.getElementById("descText");
const buttonsWrap = document.getElementById("buttonsWrap");
const toggleBtn = document.getElementById("toggleBtn");
const explanationBox = document.getElementById("explanationBox");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackText = document.getElementById("feedbackText");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

function loadScenario() {
  const s = scenarios[current];
  answered = false;
  modeText.textContent = s.mode;
  countText.textContent = `Cenário ${current + 1} de ${scenarios.length}`;
  scenarioImage.src = s.image;
  scenarioNote.textContent = s.note;
  questionText.textContent = s.question;
  descText.textContent = s.description;

  buttonsWrap.innerHTML = "";
  s.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = index === 0 ? "answer green" : "answer red";
    btn.textContent = choice;
    btn.addEventListener("click", () => answer(index));
    buttonsWrap.appendChild(btn);
  });

  feedbackTitle.textContent = "Explicação";
  feedbackText.textContent = "Escolha uma resposta para ver a explicação.";
  explanationBox.classList.remove("show");
  nextBtn.disabled = true;
}

function answer(index) {

    if (answered) return;

    answered = true;

    const s = scenarios[current];
    const buttons = Array.from(buttonsWrap.querySelectorAll("button"));

    let acertou = false;

    if(index === s.correctIndex){
        acertou = true;
    }

    buttons.forEach((btn, i) => {
        btn.disabled = true;

        if (i === s.correctIndex) {
            btn.classList.add("correct");
        }

        if (i === index && i !== s.correctIndex) {
            btn.classList.add("wrong");
        }
    });

    // 🔥 AQUI É O IF ELSE
    if(acertou){
        feedbackTitle.textContent = "✔ Você acertou!";
    } else {
        feedbackTitle.textContent = "✖ Você errou!";
    }

    feedbackText.textContent = s.feedback;

    explanationBox.classList.add("show");
    nextBtn.disabled = false;
}

toggleBtn.addEventListener("click", () => {
  explanationBox.classList.toggle("show");
});

nextBtn.addEventListener("click", () => {
  if (current < scenarios.length - 1) {
    current++;
    loadScenario();
  } else {
    modeText.textContent = "CONCLUÍDO";
    countText.textContent = "Fim";
    questionText.textContent = "VOCÊ CONCLUIU O TREINO";
    descText.textContent = "Agora você já tem a base de condição, custo e efeito.";
    scenarioNote.textContent = "Pode reiniciar ou editar os cenários no script.js.";
    buttonsWrap.innerHTML = "";
    explanationBox.classList.add("show");
    feedbackTitle.textContent = "Parabéns";
    feedbackText.textContent = "Você terminou os 3 cenários. A estrutura está pronta para expandir.";
    nextBtn.disabled = true;
  }
});

restartBtn.addEventListener("click", () => {
  current = 0;
  loadScenario();
});

loadScenario();
