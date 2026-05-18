const STORAGE_KEY = "prolog-em-blocos-ranking-v1";

const levels = [
  {
    chapter: "Capítulo 1",
    title: "O primeiro bloco: fato",
    icon: "🧱",
    story:
      "Na cidade de blocos de Ponta Grossa, o computador só sabe o que a gente conta para ele. Um fato é uma frase simples que diz algo verdadeiro.",
    concept:
      "Em Prolog, um fato termina com ponto. Leia assim: predio(museu). significa: museu é um prédio cadastrado.",
    code: "predio(museu).\npredio(estacao).\npredio(catedral).",
    task: "Qual linha é um fato Prolog correto?",
    type: "choice",
    options: ["predio(museu).", "predio museu", "predio(museu)", "?- predio(museu)."],
    answer: "predio(museu).",
    hint: "Procure a linha com nome, parênteses e ponto final.",
    praise: "Muito bem! Você colocou o primeiro bloco da cidade.",
  },
  {
    chapter: "Capítulo 2",
    title: "Perguntando ao computador",
    icon: "❓",
    story:
      "Depois de cadastrar fatos, você pode perguntar. É como chegar na praça e perguntar: computador, a estação está na cidade?",
    concept:
      "Uma pergunta em Prolog começa com ?-. Se o fato existir, o Prolog responde true.",
    code: "predio(estacao).\n\n?- predio(estacao).\ntrue.",
    task: "Qual pergunta verifica se catedral é um prédio?",
    type: "choice",
    options: ["?- predio(catedral).", "predio(catedral).", "true predio(catedral).", "? predio catedral"],
    answer: "?- predio(catedral).",
    hint: "Perguntas começam com ?- e também terminam com ponto.",
    praise: "Excelente pergunta! O computador entendeu você.",
  },
  {
    chapter: "Capítulo 3",
    title: "Objetos têm características",
    icon: "🏢",
    story:
      "Agora vamos marcar características. Alguns lugares são altos, outros são históricos, outros ficam perto da praça. Cada característica pode virar um fato.",
    concept:
      "historico(catedral). quer dizer: a catedral é histórica. O nome antes dos parênteses é o predicado.",
    code: "historico(catedral).\nhistorico(estacao).\nalto(edificio_manhattan).",
    task: "Complete o fato: a estação é histórica.",
    type: "fill",
    prefix: "",
    suffix: "",
    answer: "historico(estacao).",
    placeholder: "Digite o fato completo",
    hint: "Use historico, depois parênteses, estacao e ponto.",
    praise: "Perfeito! Você descreveu um lugar com uma característica.",
  },
  {
    chapter: "Capítulo 4",
    title: "Variável: a peça surpresa",
    icon: "🔎",
    story:
      "Um morador da cidade quer descobrir todos os prédios cadastrados. Em Prolog, uma variável é uma caixinha que pode receber respostas.",
    concept:
      "Variáveis começam com letra maiúscula. Em predio(X), o X pode virar museu, estacao ou catedral.",
    code: "predio(museu).\npredio(estacao).\npredio(catedral).\n\n?- predio(X).",
    task: "Qual opção usa uma variável corretamente?",
    type: "choice",
    options: ["predio(X).", "predio(x).", "Predio(x).", "predio(qual)."],
    answer: "predio(X).",
    hint: "Variável começa com letra maiúscula.",
    praise: "Boa! Você encontrou a peça surpresa X.",
  },
  {
    chapter: "Capítulo 5",
    title: "Ligando duas ideias",
    icon: "🌉",
    story:
      "Na cidade, alguns prédios ficam perto da praça. Podemos guardar a relação entre dois objetos, como se fosse uma ponte entre blocos.",
    concept:
      "perto_de(museu, praca). tem dois valores. Leia: museu fica perto da praça.",
    code: "perto_de(museu, praca).\nperto_de(catedral, praca).\nperto_de(estacao, trilho).",
    task: "Qual consulta pergunta: o que fica perto da praça?",
    type: "choice",
    options: ["?- perto_de(O_que, praca).", "?- perto_de(praca).", "perto_de(O_que, praca).", "?- perto_de(o_que, praca)."],
    answer: "?- perto_de(O_que, praca).",
    hint: "A variável precisa começar com letra maiúscula.",
    praise: "Muito bem! Você usou uma variável para procurar respostas.",
  },
  {
    chapter: "Capítulo 6",
    title: "Regra: se isso, então aquilo",
    icon: "⚙",
    story:
      "O mestre construtor quer uma regra: um lugar é ponto turístico se ele é histórico. Assim o computador aprende uma ideia nova a partir de outra.",
    concept:
      "Em Prolog, :- pode ser lido como 'se'. ponto_turistico(X) :- historico(X).",
    code: "historico(catedral).\nhistorico(estacao).\n\nponto_turistico(X) :- historico(X).",
    task: "Qual regra diz: X é visitável se X é ponto turístico?",
    type: "choice",
    options: [
      "visitavel(X) :- ponto_turistico(X).",
      "visitavel(X) ponto_turistico(X).",
      "visitavel(x) :- ponto_turistico(x)",
      ":- visitavel(X), ponto_turistico(X).",
    ],
    answer: "visitavel(X) :- ponto_turistico(X).",
    hint: "Regra tem cabeça, :-, condição e ponto final.",
    praise: "Ótimo! Você criou uma regra de verdade.",
  },
  {
    chapter: "Capítulo 7",
    title: "Blocos favoritos",
    icon: "⛏",
    story:
      "O construtor gosta de blocos. Vamos ensinar ao Prolog preferências simples, como em um inventário de jogo de construção.",
    concept:
      "gosta(ana, blocos). significa: Ana gosta de blocos.",
    code: "gosta(ana, blocos).\ngosta(leo, predios).\ngosta(leo, blocos).",
    task: "Qual pergunta descobre quem gosta de blocos?",
    type: "choice",
    options: ["?- gosta(Quem, blocos).", "?- gosta(blocos, Quem).", "gosta(Quem, blocos).", "?- gosta(quem, blocos)."],
    answer: "?- gosta(Quem, blocos).",
    hint: "Quem deve ser variável, então começa com Q maiúsculo.",
    praise: "Parabéns! Você pesquisou no inventário usando Prolog.",
  },
  {
    chapter: "Capítulo 8",
    title: "Missão final: cidade inteligente",
    icon: "⭐",
    story:
      "A cidade de blocos está quase pronta. Agora o computador precisa saber que um lugar é legal_para_visitar quando é histórico e fica perto da praça.",
    concept:
      "Use vírgula para dizer 'e'. A regra fica: legal_para_visitar(X) se historico(X) e perto_de(X, praca).",
    code: "historico(catedral).\nperto_de(catedral, praca).\n\nlegal_para_visitar(X) :- historico(X), perto_de(X, praca).",
    task: "Complete a regra final.",
    type: "fill",
    prefix: "",
    suffix: "",
    answer: "legal_para_visitar(X) :- historico(X), perto_de(X, praca).",
    placeholder: "Digite a regra completa",
    hint: "Use legal_para_visitar(X), depois :-, historico(X), vírgula, perto_de(X, praca) e ponto.",
    praise: "Incrível! Você construiu uma regra com duas condições.",
  },
];

const state = {
  player: "",
  index: 0,
  score: 0,
  correct: 0,
  stars: 0,
  selected: "",
  hintUsed: false,
};

const $ = (selector) => document.querySelector(selector);
const screens = {
  start: $("#start-screen"),
  game: $("#game-screen"),
  result: $("#result-screen"),
};

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("is-active"));
  screens[name].classList.add("is-active");
}

function normalize(value) {
  return value.trim().replace(/\s+/g, " ");
}

function startGame(player) {
  state.player = player.trim();
  state.index = 0;
  state.score = 0;
  state.correct = 0;
  state.stars = 0;
  state.selected = "";
  $("#hud-player").textContent = state.player;
  showScreen("game");
  renderLevel();
}

function renderLevel() {
  const level = levels[state.index];
  state.selected = "";
  state.hintUsed = false;

  $("#level-label").textContent = `${level.chapter} · ${state.index + 1}/${levels.length}`;
  $("#level-title").textContent = level.title;
  $("#story-icon").textContent = level.icon;
  $("#story-text").textContent = level.story;
  $("#concept-box").textContent = level.concept;
  $("#code-sample").textContent = level.code;
  $("#task-text").textContent = level.task;
  $("#progress-bar").style.width = `${(state.index / levels.length) * 100}%`;
  $("#feedback").hidden = true;
  $("#feedback").className = "feedback";
  $("#feedback").textContent = "";
  $("#check-button").disabled = false;
  $("#hint-button").disabled = false;
  $("#next-button").disabled = true;
  renderAnswer(level);
  updateHud();
}

function renderAnswer(level) {
  const area = $("#answer-area");
  area.innerHTML = "";

  if (level.type === "choice") {
    level.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      button.textContent = option;
      button.addEventListener("click", () => {
        state.selected = option;
        document.querySelectorAll(".choice").forEach((choice) => choice.classList.remove("is-selected"));
        button.classList.add("is-selected");
      });
      area.appendChild(button);
    });
    return;
  }

  const row = document.createElement("div");
  row.className = "fill-row";
  const input = document.createElement("input");
  input.type = "text";
  input.id = "fill-answer";
  input.placeholder = level.placeholder;
  input.autocomplete = "off";
  input.addEventListener("input", () => {
    state.selected = input.value;
  });
  const paste = document.createElement("button");
  paste.type = "button";
  paste.className = "soft";
  paste.textContent = "Usar modelo";
  paste.addEventListener("click", () => {
    input.value = level.answer;
    state.selected = level.answer;
  });
  row.append(input, paste);
  area.appendChild(row);
}

function updateHud() {
  $("#hud-score").textContent = state.score;
  $("#hud-stars").textContent = "★".repeat(state.stars) + "☆".repeat(Math.max(0, 5 - state.stars));
}

function checkAnswer() {
  const level = levels[state.index];
  const answer = normalize(state.selected);
  if (!answer) {
    showFeedback("Escolha ou escreva uma resposta. Você consegue, vamos por partes.", true);
    return;
  }

  const isCorrect = answer === normalize(level.answer);
  if (isCorrect) {
    const points = state.hintUsed ? 80 : 120;
    state.score += points;
    state.correct += 1;
    state.stars = Math.min(5, Math.ceil((state.correct / levels.length) * 5));
    updateHud();
    showFeedback(`${level.praise} +${points} pontos.`, false);
    $("#check-button").disabled = true;
    $("#hint-button").disabled = true;
    $("#next-button").disabled = false;
    document.querySelectorAll(".choice").forEach((choice) => {
      choice.disabled = true;
      if (choice.textContent === level.answer) choice.classList.add("is-selected");
    });
    const input = $("#fill-answer");
    if (input) input.disabled = true;
    return;
  }

  showFeedback(`Boa tentativa. Ainda não foi dessa vez. Pista: ${level.hint}`, true);
  state.hintUsed = true;
}

function showFeedback(message, warning) {
  const feedback = $("#feedback");
  feedback.hidden = false;
  feedback.className = warning ? "feedback warn" : "feedback";
  feedback.textContent = message;
}

function showHint() {
  const level = levels[state.index];
  state.hintUsed = true;
  showFeedback(`Pista tranquila: ${level.hint}`, true);
}

function nextLevel() {
  if (state.index + 1 >= levels.length) {
    finishGame();
    return;
  }
  state.index += 1;
  renderLevel();
}

function finishGame() {
  $("#progress-bar").style.width = "100%";
  const record = {
    name: state.player,
    score: state.score,
    stars: state.stars,
    correct: state.correct,
    total: levels.length,
    date: new Date().toLocaleString("pt-BR"),
  };
  saveRecord(record);
  $("#result-title").textContent = `Parabéns, ${state.player}!`;
  $("#result-text").textContent =
    "Você começou do zero e já ensinou fatos, perguntas, variáveis e regras para o Prolog. Isso é uma ótima construção.";
  $("#final-score").textContent = state.score;
  $("#final-stars").textContent = state.stars;
  $("#final-correct").textContent = `${state.correct}/${levels.length}`;
  showScreen("result");
  renderRanking();
}

function getRanking() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function setRanking(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function saveRecord(record) {
  const ranking = getRanking();
  ranking.push(record);
  ranking.sort((a, b) => b.score - a.score || b.stars - a.stars);
  setRanking(ranking.slice(0, 100));
}

function renderRanking() {
  const list = $("#ranking-list");
  const ranking = getRanking().slice(0, 10);
  list.innerHTML = "";
  if (!ranking.length) {
    const empty = document.createElement("li");
    empty.textContent = "Ainda não há construtores no placar.";
    list.appendChild(empty);
    return;
  }
  ranking.forEach((record) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${escapeHtml(record.name)} · ${record.score} pontos</strong><span>${record.stars} estrelas · ${record.correct}/${record.total} missões · ${record.date}</span>`;
    list.appendChild(item);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[char];
  });
}

function exportRanking() {
  const header = ["nome", "pontos", "estrelas", "missoes", "total", "data"];
  const rows = getRanking().map((record) => [
    record.name,
    record.score,
    record.stars,
    record.correct,
    record.total,
    record.date,
  ]);
  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ranking-prolog-em-blocos.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function parseCsvLine(line) {
  const values = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];
    if (char === '"' && quoted && next === '"') {
      current += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  values.push(current);
  return values;
}

function importRanking(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const rows = String(reader.result)
      .split(/\r?\n/)
      .slice(1)
      .filter(Boolean)
      .map(parseCsvLine)
      .map(([name, score, stars, correct, total, date]) => ({
        name,
        score: Number(score),
        stars: Number(stars),
        correct: Number(correct),
        total: Number(total),
        date,
      }))
      .filter((record) => record.name && Number.isFinite(record.score));
    const merged = [...getRanking(), ...rows].sort((a, b) => b.score - a.score || b.stars - a.stars);
    setRanking(merged.slice(0, 100));
    renderRanking();
  };
  reader.readAsText(file, "utf-8");
}

$("#player-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#player-name").value.trim();
  if (name) startGame(name);
});

$("#check-button").addEventListener("click", checkAnswer);
$("#hint-button").addEventListener("click", showHint);
$("#next-button").addEventListener("click", nextLevel);
$("#play-again").addEventListener("click", () => showScreen("start"));
$("#export-ranking").addEventListener("click", exportRanking);
$("#import-ranking").addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (file) importRanking(file);
  event.target.value = "";
});

renderRanking();
