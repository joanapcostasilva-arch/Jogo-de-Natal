const stations = [
  {
    title: "O Presépio",
    shortTitle: "Presépio",
    icon: "🏡",
    art: "👶",
    sparkle: "✨",
    story:
      "Na noite de Natal, muitas famílias de Vila Meã juntam figuras pequenas para contar a história do nascimento de Jesus. Cada personagem encontra o seu lugar na cena.",
    fact: "O presépio ajuda-nos a imaginar o primeiro Natal, com calma e carinho.",
    questions: [
      {
        question: "O que representa o presépio?",
        prompt: "Escolhe a resposta que conta melhor a história.",
        hint: "Pensa no bebé Jesus e no lugar onde nasceu.",
        answers: [
          { icon: "👶", title: "O nascimento de Jesus", detail: "Uma história de esperança", correct: true },
          { icon: "🎂", title: "Uma festa de aniversário", detail: "Uma celebração muito especial", correct: false },
          { icon: "🚂", title: "Uma viagem de comboio", detail: "Com muitas paragens", correct: false }
        ]
      },
      {
        question: "Quem é a figura principal do presépio?",
        prompt: "Escolhe a pessoa mais importante desta história.",
        hint: "É o bebé que nasceu em Belém.",
        answers: [
          { icon: "👶", title: "O Menino Jesus", detail: "O bebé de Belém", correct: true },
          { icon: "🎅", title: "O Pai Natal", detail: "Entregou presentes", correct: false },
          { icon: "👑", title: "Um Rei Mago", detail: "Trouxe um presente", correct: false }
        ]
      }
    ]
  },
  {
    title: "A Árvore e o Pai Natal",
    shortTitle: "Árvore e Pai Natal",
    icon: "🎄",
    art: "🎅",
    sparkle: "⭐",
    story:
      "A árvore ganha luzes, estrelas e bolas coloridas. O Pai Natal aparece nas histórias de Natal para lembrar que dar um presente pode fazer alguém sorrir.",
    fact: "A árvore é também um símbolo de esperança e de um novo começo.",
    questions: [
      {
        question: "Que gesto o Pai Natal nos ensina?",
        prompt: "Escolhe o que torna o Natal mais alegre.",
        hint: "É uma coisa que fazemos com o coração, sem esperar nada em troca.",
        answers: [
          { icon: "🎁", title: "Partilhar e ser generoso", detail: "Dar com carinho", correct: true },
          { icon: "🛌", title: "Dormir o dia todo", detail: "Mesmo no dia de Natal", correct: false },
          { icon: "📱", title: "Ficar sempre ao telemóvel", detail: "Sem olhar para ninguém", correct: false }
        ]
      },
      {
        question: "O que simboliza a árvore de Natal?",
        prompt: "Escolhe o sentimento que as suas luzes nos trazem.",
        hint: "É algo que desejamos para o futuro.",
        answers: [
          { icon: "🌱", title: "Esperança", detail: "Um novo começo", correct: true },
          { icon: "🌧️", title: "Uma tempestade", detail: "Com muita chuva", correct: false },
          { icon: "🧹", title: "Uma tarefa de limpar", detail: "Para fazer em casa", correct: false }
        ]
      }
    ]
  },
  {
    title: "Os Reis Magos",
    shortTitle: "Reis Magos",
    icon: "👑",
    art: "⭐",
    sparkle: "🌟",
    story:
      "Os três Reis Magos seguiram uma estrela até encontrar o Menino Jesus. Trouxeram ouro, incenso e mirra, e ainda hoje o canto dos Reis faz parte das tradições portuguesas.",
    fact: "Cantar os Reis é uma tradição antiga que leva música e alegria às casas.",
    questions: [
      {
        question: "O que guiaram os Reis Magos?",
        prompt: "Procura o sinal que brilhou no céu.",
        hint: "É pequena, brilha à noite e aparece no topo da árvore.",
        answers: [
          { icon: "⭐", title: "Uma estrela", detail: "Brilhava no céu", correct: true },
          { icon: "🚦", title: "Um semáforo", detail: "Serve para os carros", correct: false },
          { icon: "🧭", title: "Uma bússola", detail: "Mostra os pontos cardeais", correct: false }
        ]
      },
      {
        question: "Quantos Reis Magos seguiram a estrela?",
        prompt: "Conta os Reis da história.",
        hint: "O nome da história diz quantos são.",
        answers: [
          { icon: "3️⃣", title: "Três", detail: "Três Reis Magos", correct: true },
          { icon: "2️⃣", title: "Dois", detail: "Dois viajantes", correct: false },
          { icon: "4️⃣", title: "Quatro", detail: "Quatro companheiros", correct: false }
        ]
      }
    ]
  },
  {
    title: "As Janeiras",
    shortTitle: "Janeiras",
    icon: "🎶",
    art: "🎵",
    sparkle: "🎼",
    story:
      "Em janeiro, grupos de pessoas cantam janeiras de porta em porta. Levam boa sorte aos vizinhos e recebem, muitas vezes, doces ou outros presentes simples.",
    fact: "As janeiras mostram como a música pode juntar toda a comunidade.",
    questions: [
      {
        question: "Como se chamam estes cantos tradicionais?",
        prompt: "Escolhe o nome certo da tradição.",
        hint: "Começa como o primeiro mês do ano.",
        answers: [
          { icon: "🎶", title: "Janeiras", detail: "Cantigas de janeiro", correct: true },
          { icon: "🐦", title: "Passarinhos", detail: "Cantam na primavera", correct: false },
          { icon: "🎤", title: "Concerto moderno", detail: "Com microfone e luzes", correct: false }
        ]
      },
      {
        question: "Em que mês se cantam as Janeiras?",
        prompt: "Escolhe o mês desta tradição portuguesa.",
        hint: "É o primeiro mês do ano.",
        answers: [
          { icon: "1️⃣", title: "Janeiro", detail: "O primeiro mês", correct: true },
          { icon: "7️⃣", title: "Julho", detail: "O mês das férias", correct: false },
          { icon: "1️⃣2️⃣", title: "Dezembro", detail: "O mês do Natal", correct: false }
        ]
      }
    ]
  },
  {
    title: "A Mesa de Natal",
    shortTitle: "Mesa de Natal",
    icon: "🍽️",
    art: "🍲",
    sparkle: "🍬",
    story:
      "À mesa de Natal, cada família tem os seus sabores preferidos. Em muitas casas portuguesas aparecem bacalhau, peru, filhoses, rabanadas e bolo-rei, preparados por quem gosta de receber.",
    fact: "Os sabores são diferentes de família para família — o importante é estar juntos.",
    questions: [
      {
        question: "Qual destes é um doce clássico de Natal?",
        prompt: "Escolhe o doce que pode aparecer à mesa.",
        hint: "É um bolo redondo, muitas vezes decorado com fruta cristalizada.",
        answers: [
          { icon: "🍰", title: "Bolo-rei", detail: "Fruta e muita tradição", correct: true },
          { icon: "🐟", title: "Bacalhau", detail: "Um prato muito apreciado", correct: false },
          { icon: "🦃", title: "Peru", detail: "Assado para a ceia", correct: false }
        ]
      },
      {
        question: "Qual destes é um prato tradicional de Natal?",
        prompt: "Escolhe uma comida salgada da mesa natalícia.",
        hint: "É um peixe muito apreciado em Portugal.",
        answers: [
          { icon: "🐟", title: "Bacalhau", detail: "Um prato muito apreciado", correct: true },
          { icon: "🍰", title: "Bolo-rei", detail: "Um doce de Natal", correct: false },
          { icon: "🍩", title: "Filhoses", detail: "Um doce frito", correct: false }
        ]
      }
    ]
  },
  {
    title: "A Loja de Roupa",
    shortTitle: "Loja de Roupa",
    icon: "👕",
    art: "🧥",
    sparkle: "✨",
    story:
      "Na loja de roupa de Vila Meã, as famílias escolhem peças quentes e confortáveis para as festas. Comprar perto de casa ajuda os comerciantes locais.",
    fact: "Uma roupa nova pode ser um presente especial para quem queremos muito.",
    questions: [
      {
        question: "Que peça ajuda a proteger do frio?",
        prompt: "Escolhe a roupa mais quentinha.",
        hint: "É comprida e serve para cobrir o corpo.",
        answers: [
          { icon: "🧥", title: "Casaco", detail: "Quente e confortável", correct: true },
          { icon: "🩴", title: "Chinelos", detail: "Para andar em casa", correct: false },
          { icon: "🕶️", title: "Óculos de sol", detail: "Para dias muito claros", correct: false }
        ]
      },
      {
        question: "Porque é bom comprar na loja local?",
        prompt: "Escolhe o benefício para Vila Meã.",
        hint: "Pensa nas pessoas que trabalham na vila.",
        answers: [
          { icon: "🏘️", title: "Ajuda o comércio local", detail: "As lojas continuam perto", correct: true },
          { icon: "🌍", title: "Leva a vila para longe", detail: "A vila desaparece", correct: false },
          { icon: "🛑", title: "Fecha todas as lojas", detail: "Sem comerciantes", correct: false }
        ]
      }
    ]
  },
  {
    title: "A Biblioteca",
    shortTitle: "Biblioteca",
    icon: "📚",
    art: "📖",
    sparkle: "⭐",
    story:
      "Na biblioteca, as crianças podem descobrir histórias de Natal, contos antigos e livros sobre Vila Meã. Ler juntos é uma forma bonita de passar o inverno.",
    fact: "Um livro pode levar-nos a muitos lugares sem sair da cadeira.",
    questions: [
      {
        question: "Onde podemos descobrir novas histórias?",
        prompt: "Escolhe o lugar cheio de livros.",
        hint: "Começa com a letra B.",
        answers: [
          { icon: "📚", title: "Biblioteca", detail: "Casa de muitos livros", correct: true },
          { icon: "🐟", title: "Peixaria", detail: "Venda de peixe fresco", correct: false },
          { icon: "🥩", title: "Talho", detail: "Venda de carne", correct: false }
        ]
      },
      {
        question: "O que podemos fazer com um livro?",
        prompt: "Escolhe uma atividade divertida.",
        hint: "Usamos os olhos e a imaginação.",
        answers: [
          { icon: "📖", title: "Ler e imaginar", detail: "Viajar sem sair do lugar", correct: true },
          { icon: "🍳", title: "Cozinhar o livro", detail: "Os livros não são comida", correct: false },
          { icon: "🧦", title: "Usar como meia", detail: "Não serve para vestir", correct: false }
        ]
      }
    ]
  },
  {
    title: "A Peixaria",
    shortTitle: "Peixaria",
    icon: "🐟",
    art: "🐠",
    sparkle: "🌊",
    story:
      "Na peixaria, o peixe fresco chega ao mercado para ajudar a preparar a ceia. Muitas famílias portuguesas escolhem bacalhau para a mesa de Natal.",
    fact: "O peixe é um alimento que deve ser comprado fresco e guardado corretamente.",
    questions: [
      {
        question: "Qual peixe é muito usado na ceia portuguesa?",
        prompt: "Escolhe o peixe da nossa mesa de Natal.",
        hint: "Começa com a letra B.",
        answers: [
          { icon: "🐟", title: "Bacalhau", detail: "Um clássico português", correct: true },
          { icon: "🦁", title: "Leão", detail: "Vive na savana", correct: false },
          { icon: "🐦", title: "Pássaro", detail: "Voa pelo céu", correct: false }
        ]
      },
      {
        question: "Onde podemos comprar peixe fresco?",
        prompt: "Escolhe a loja certa.",
        hint: "O nome começa com a letra P.",
        answers: [
          { icon: "🐠", title: "Peixaria", detail: "Loja especializada em peixe", correct: true },
          { icon: "📚", title: "Biblioteca", detail: "Loja de livros", correct: false },
          { icon: "👕", title: "Loja de roupa", detail: "Loja de vestuário", correct: false }
        ]
      }
    ]
  },
  {
    title: "O Talho",
    shortTitle: "Talho",
    icon: "🥩",
    art: "🍗",
    sparkle: "⭐",
    story:
      "No talho, o talhante prepara carne fresca para as famílias de Vila Meã. Na mesa de Natal, algumas casas gostam de servir peru ou outras receitas tradicionais.",
    fact: "A carne deve ser escolhida com cuidado e guardada em frio.",
    questions: [
      {
        question: "Qual ave pode aparecer na mesa de Natal?",
        prompt: "Escolhe a ave assada.",
        hint: "É grande e começa com a letra P.",
        answers: [
          { icon: "🦃", title: "Peru", detail: "Uma ave para assar", correct: true },
          { icon: "🐧", title: "Pinguim", detail: "Vive onde faz muito frio", correct: false },
          { icon: "🦆", title: "Pato", detail: "Nada em lagos", correct: false }
        ]
      },
      {
        question: "Onde podemos comprar carne fresca?",
        prompt: "Escolhe a loja certa.",
        hint: "O nome começa com a letra T.",
        answers: [
          { icon: "🥩", title: "Talho", detail: "Loja especializada em carne", correct: true },
          { icon: "📚", title: "Biblioteca", detail: "Loja de livros", correct: false },
          { icon: "🐟", title: "Peixaria", detail: "Loja de peixe", correct: false }
        ]
      }
    ]
  }
];

const state = {
  currentStation: 0,
  currentQuestion: 0,
  completed: [],
  soundOn: true
};

const app = document.querySelector("#app");
const screens = [...document.querySelectorAll(".screen")];
const marketMap = document.querySelector("#market-map");
const progressFill = document.querySelector("#progress-fill");
const progressLabel = document.querySelector("#progress-label");
const starCount = document.querySelector("#star-count");
const soundToggle = document.querySelector("#sound-toggle");
const feedback = document.querySelector("#feedback");
const celebration = document.querySelector("#celebration");
const christmasMusic = document.querySelector("#christmas-music");
christmasMusic.src = window.CHRISTMAS_MUSIC_DATA;

function startMusic() {
  if (!state.soundOn) {
    return;
  }
  christmasMusic.play().catch(() => {
    // Browsers require a user gesture before starting audio.
  });
}

function stopMusic() {
  christmasMusic.pause();
}

function showScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.id === screenId);
  });
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function starsMarkup() {
  return stations.map((_, index) => (state.completed.includes(index) ? "★" : "☆")).join("");
}

function updateProgress() {
  const completedCount = state.completed.length;
  progressFill.style.width = `${(completedCount / stations.length) * 100}%`;
  progressLabel.textContent = `${completedCount} de ${stations.length} bancas`;
  starCount.textContent = starsMarkup();
  starCount.setAttribute("aria-label", `${completedCount} estrelas`);
  document.querySelector("#question-stars").textContent = starsMarkup();
}

function renderMap() {
  marketMap.innerHTML = "";
  stations.forEach((station, index) => {
    const isComplete = state.completed.includes(index);
    const isUnlocked = index === 0 || state.completed.includes(index - 1);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `stall${isComplete ? " is-complete" : ""}`;
    button.disabled = !isUnlocked;
    button.innerHTML = `
      <span class="stall-number" aria-hidden="true">${station.icon}</span>
      <span class="stall-copy">
        <strong>${index + 1}. ${station.shortTitle}</strong>
        <span>${isComplete ? "História concluída" : isUnlocked ? "Pronto para visitar" : "Completa a banca anterior"}</span>
      </span>
      <span class="stall-state" aria-hidden="true">${isComplete ? "✓" : isUnlocked ? "→" : "🔒"}</span>
    `;
    button.addEventListener("click", () => openStation(index));
    marketMap.appendChild(button);
  });
  updateProgress();
}

function openStation(index) {
  state.currentStation = index;
  state.currentQuestion = 0;
  const station = stations[index];
  document.querySelector("#story-kicker").textContent = `Banca ${index + 1} de ${stations.length}`;
  document.querySelector("#story-title").textContent = station.title;
  document.querySelector("#story-text").textContent = station.story;
  document.querySelector("#story-fact").textContent = station.fact;
  const storyArt = document.querySelector("#story-art");
  storyArt.textContent = station.art;
  storyArt.dataset.sparkle = station.sparkle;
  showScreen("story-screen");
}

function renderQuestion() {
  const station = stations[state.currentStation];
  const challenge = station.questions[state.currentQuestion];
  document.querySelector("#question-kicker").textContent =
    `Banca ${state.currentStation + 1} — Pergunta ${state.currentQuestion + 1} de ${station.questions.length}`;
  document.querySelector("#question-title").textContent = challenge.question;
  document.querySelector("#question-prompt").textContent = challenge.prompt;
  feedback.className = "feedback";
  feedback.innerHTML = "";

  const answerGrid = document.querySelector("#answer-grid");
  answerGrid.innerHTML = "";
  challenge.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-card";
    button.innerHTML = `
      <span class="answer-icon" aria-hidden="true">${answer.icon}</span>
      <span class="answer-copy">
        <strong>${answer.title}</strong>
        <span>${answer.detail}</span>
      </span>
      <span class="answer-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span>
    `;
    button.addEventListener("click", () => chooseAnswer(button, answer));
    answerGrid.appendChild(button);
  });
  updateProgress();
  showScreen("question-screen");
}

function chooseAnswer(button, answer) {
  const answers = [...document.querySelectorAll(".answer-card")];
  if (answer.correct) {
    answers.forEach((item) => {
      item.disabled = true;
    });
    button.classList.add("is-correct");
    feedback.className = "feedback is-visible is-success";
    feedback.innerHTML = `
      <div>Excelente! Encontraste a resposta certa. ⭐</div>
      <button class="feedback-button" type="button">Continuar</button>
    `;
    feedback.querySelector("button").addEventListener("click", completeStation);
    launchCelebration();
    playTone("success");
  } else {
    button.classList.add("is-wrong");
    button.disabled = true;
    feedback.className = "feedback is-visible is-hint";
    const sadFaces = Array.from({ length: 4 }, (_, index) => {
      const left = 15 + index * 20;
      const top = 5 + (index % 2) * 17;
      const size = 1.8 + (index % 3) * 0.28;
      const delay = index * 0.06;
      return `<span class="sad-face" aria-hidden="true" style="left:${left}%;top:${top}px;font-size:${size}rem;animation-delay:${delay}s">😢</span>`;
    }).join("");
    feedback.innerHTML = `${sadFaces}<span>Quase! ${stations[state.currentStation].questions[state.currentQuestion].hint}</span>`;
    playTone("hint");
  }
}

function completeStation() {
  if (state.currentQuestion < stations[state.currentStation].questions.length - 1) {
    state.currentQuestion += 1;
    renderQuestion();
    return;
  }

  if (!state.completed.includes(state.currentStation)) {
    state.completed.push(state.currentStation);
  }
  state.currentQuestion = 0;

  if (state.completed.length === stations.length) {
    updateProgress();
    renderFinal();
    showScreen("final-screen");
  } else {
    renderMap();
    showScreen("map-screen");
  }
}

function renderFinal() {
  const learnedList = document.querySelector("#learned-list");
  learnedList.innerHTML = stations
    .map(
      (station) =>
        `<div class="learned-item"><span aria-hidden="true">${station.icon}</span>${station.shortTitle}</div>`
    )
    .join("");
}

function playTone(type) {
  if (!state.soundOn || !("AudioContext" in window)) {
    return;
  }

  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = type === "success" ? 660 : 240;
  gain.gain.setValueAtTime(0.08, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.22);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.22);
}

function launchCelebration() {
  celebration.innerHTML = "";
  const colors = ["#bd3842", "#f2b63d", "#2d7962", "#7c63c7"];

  for (let index = 0; index < 18; index += 1) {
    const firework = document.createElement("span");
    firework.className = "firework";
    firework.style.left = `${6 + Math.random() * 88}%`;
    firework.style.top = `${8 + Math.random() * 58}%`;
    firework.style.background = colors[index % colors.length];
    firework.style.animationDelay = `${(index % 6) * 0.09}s`;
    celebration.appendChild(firework);
  }

  for (let index = 0; index < 6; index += 1) {
    const reindeer = document.createElement("span");
    reindeer.className = "dancing-reindeer";
    reindeer.textContent = "🦌";
    reindeer.style.left = `${14 + index * 14}%`;
    reindeer.style.bottom = `${10 + (index % 3) * 10}%`;
    reindeer.style.fontSize = `${2.1 + (index % 3) * 0.25}rem`;
    reindeer.style.animationDelay = `${(index % 6) * 0.06}s`;
    reindeer.style.animationDuration = `${1.55 + (index % 3) * 0.15}s`;
    celebration.appendChild(reindeer);
  }

  for (let index = 0; index < 1; index += 1) {
    const santa = document.createElement("span");
    santa.className = "dancing-santa";
    santa.textContent = "🎅";
    santa.style.left = `${8 + index * 14}%`;
    santa.style.bottom = `${8 + (index % 2) * 12}%`;
    santa.style.fontSize = `${2.25 + (index % 2) * 0.3}rem`;
    santa.style.animationDelay = `${index * 0.08}s`;
    celebration.appendChild(santa);
  }

  for (let index = 0; index < 1; index += 1) {
    const mrsClaus = document.createElement("span");
    mrsClaus.className = "dancing-mrs-claus";
    mrsClaus.textContent = "🤶";
    mrsClaus.style.right = `${8 + index * 14}%`;
    mrsClaus.style.bottom = `${9 + (index % 2) * 12}%`;
    mrsClaus.style.fontSize = `${2.25 + (index % 2) * 0.3}rem`;
    mrsClaus.style.animationDelay = `${index * 0.08}s`;
    celebration.appendChild(mrsClaus);
  }

  window.setTimeout(() => {
    celebration.innerHTML = "";
  }, 2300);
}

function restart() {
  state.currentStation = 0;
  state.currentQuestion = 0;
  state.completed = [];
  renderMap();
  showScreen("map-screen");
}

document.querySelector('[data-action="start"]').addEventListener("click", () => {
  startMusic();
  renderMap();
  showScreen("map-screen");
});

document.querySelector('[data-action="map"]').addEventListener("click", () => {
  renderMap();
  showScreen("map-screen");
});

document.querySelector('[data-action="story"]').addEventListener("click", () => {
  openStation(state.currentStation);
});

document.querySelector('[data-action="question"]').addEventListener("click", renderQuestion);
document.querySelector('[data-action="restart"]').addEventListener("click", restart);
document.querySelector('[data-action="home"]').addEventListener("click", (event) => {
  event.preventDefault();
  showScreen("home-screen");
});

soundToggle.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  soundToggle.setAttribute("aria-pressed", String(state.soundOn));
  soundToggle.setAttribute("aria-label", state.soundOn ? "Desligar som" : "Ligar som");
  if (state.soundOn) {
    startMusic();
  } else {
    stopMusic();
  }
});

renderMap();
