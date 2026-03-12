const lessons = [
  {
    id: 'intro',
    level: 'Level 1',
    title: 'Hej Python',
    summary: 'Python kan skriva text med print(). Börja med små program som ger direkt feedback.',
    code: 'print("Hej världen!")\nprint("Jag lär mig Python")',
    challenge: 'Mini-uppdrag: skriv ut ditt namn och din favoritmat.',
  },
  {
    id: 'variables',
    level: 'Level 2',
    title: 'Variabler',
    summary: 'En variabel sparar data. Python har bland annat strängar, heltal och decimaltal.',
    code: 'namn = "Sara"\nålder = 12\npoäng = 9.5\nprint(namn, ålder, poäng)',
    challenge: 'Mini-uppdrag: skapa variabler för stad, år och temperatur.',
  },
  {
    id: 'if',
    level: 'Level 3',
    title: 'if-satser',
    summary: 'if hjälper programmet att fatta beslut.',
    code: 'poäng = 8\nif poäng >= 5:\n    print("Du klarade nivån!")\nelse:\n    print("Försök igen!")',
    challenge: 'Mini-uppdrag: skriv ett program som säger om någon är myndig eller inte.',
  },
  {
    id: 'loops',
    level: 'Level 4',
    title: 'Loopar',
    summary: 'Loopar upprepar kod. for används ofta när du vill gå igenom en lista eller en serie värden.',
    code: 'for tal in range(1, 6):\n    print("Nivå", tal)',
    challenge: 'Mini-uppdrag: skriv ut talen 1 till 10.',
  },
  {
    id: 'lists',
    level: 'Level 5',
    title: 'Listor',
    summary: 'Listor lagrar flera värden i ordning. Du kan hämta och ändra innehåll.',
    code: 'frukter = ["äpple", "banan", "mango"]\nprint(frukter[0])\nfrukter.append("kiwi")\nprint(frukter)',
    challenge: 'Mini-uppdrag: gör en lista med tre spel eller filmer.',
  },
  {
    id: 'functions',
    level: 'Level 6',
    title: 'Funktioner',
    summary: 'Funktioner gör att du kan återanvända kod och ge den ett namn.',
    code: 'def hälsa(namn):\n    print(f"Hej {namn}!")\n\nhälsa("Alex")',
    challenge: 'Mini-uppdrag: skapa en funktion som dubblar ett tal.',
  },
];

const quizQuestions = [
  {
    question: 'Vad gör print() i Python?',
    options: ['Raderar en variabel', 'Skriver ut text eller värden', 'Startar en loop', 'Skapar en lista'],
    answer: 1,
    explanation: 'Rätt. print() visar data i terminalen eller konsolen.'
  },
  {
    question: 'Vilken datatyp passar bäst för text?',
    options: ['int', 'str', 'float', 'bool'],
    answer: 1,
    explanation: 'Rätt. str används för textsträngar.'
  },
  {
    question: 'Vad används if till?',
    options: ['Att upprepa kod', 'Att spara listor', 'Att fatta beslut', 'Att importera moduler'],
    answer: 2,
    explanation: 'Rätt. if kontrollerar villkor och väljer väg.'
  },
  {
    question: 'Vad ger range(1, 4) i en for-loop?',
    options: ['1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3', 'bara 4'],
    answer: 0,
    explanation: 'Rätt. stoppvärdet ingår inte.'
  },
  {
    question: 'Hur lägger du till ett nytt värde sist i en lista?',
    options: ['lista.add()', 'lista.push()', 'lista.append()', 'lista.insertLast()'],
    answer: 2,
    explanation: 'Rätt. append() lägger till sist i listan.'
  },
  {
    question: 'Vad är en funktion?',
    options: ['En upprepad lista', 'Kod som kan återanvändas', 'En typ av variabel', 'En kommentar'],
    answer: 1,
    explanation: 'Rätt. Funktioner samlar kod i återanvändbara block.'
  }
];

const badges = [
  { id: 'first_step', name: 'Första steget', need: 1, icon: '🚀' },
  { id: 'student', name: 'Kodstudent', need: 3, icon: '📘' },
  { id: 'loop_master', name: 'Loopmästare', need: 5, icon: '🔁' },
  { id: 'python_pal', name: 'Pythonvän', need: 6, icon: '🐍' },
];

const state = JSON.parse(localStorage.getItem('pykul-state') || 'null') || {
  xp: 0,
  completed: [],
  streak: 0,
  lastActive: null,
};

function saveState() {
  localStorage.setItem('pykul-state', JSON.stringify(state));
}

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastActive === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.streak = state.lastActive === yesterday ? state.streak + 1 : 1;
  state.lastActive = today;
  saveState();
}

function levelFromXp(xp) {
  return Math.floor(xp / 60) + 1;
}

function progressPct() {
  return Math.round((state.completed.length / lessons.length) * 100);
}

function renderStats() {
  document.getElementById('xpValue').textContent = state.xp;
  document.getElementById('levelValue').textContent = levelFromXp(state.xp);
  document.getElementById('streakValue').textContent = `${state.streak} 🔥`;
  document.getElementById('progressValue').textContent = `${progressPct()}%`;
}

function confetti(text = '🎉') {
  const el = document.createElement('div');
  el.className = 'confetti';
  el.textContent = `${text} Bra jobbat!`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function renderLessons() {
  const list = document.getElementById('lessonList');
  list.innerHTML = '';
  const tpl = document.getElementById('lessonTemplate');

  lessons.forEach((lesson) => {
    const node = tpl.content.cloneNode(true);
    node.querySelector('.pill').textContent = lesson.level;
    node.querySelector('.lesson-title').textContent = lesson.title;
    node.querySelector('.lesson-summary').textContent = lesson.summary;
    node.querySelector('.code-block').textContent = lesson.code;
    node.querySelector('.lesson-challenge').textContent = lesson.challenge;

    const body = node.querySelector('.lesson-body');
    const toggle = node.querySelector('.lesson-toggle');
    toggle.addEventListener('click', () => {
      body.classList.toggle('hidden');
      toggle.textContent = body.classList.contains('hidden') ? 'Öppna' : 'Stäng';
    });

    const completeBtn = node.querySelector('.complete-btn');
    if (state.completed.includes(lesson.id)) {
      completeBtn.disabled = true;
      completeBtn.textContent = 'Klar ✅';
    }
    completeBtn.addEventListener('click', () => {
      if (state.completed.includes(lesson.id)) return;
      state.completed.push(lesson.id);
      state.xp += 20;
      updateStreak();
      saveState();
      renderAll();
      confetti('🎓');
    });

    list.appendChild(node);
  });
}

function randomQuestion() {
  return quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
}

let currentQuiz = null;
function renderQuiz() {
  currentQuiz = randomQuestion();
  document.getElementById('quizQuestion').textContent = currentQuiz.question;
  const options = document.getElementById('quizOptions');
  const feedback = document.getElementById('quizFeedback');
  feedback.textContent = '';
  options.innerHTML = '';

  currentQuiz.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.addEventListener('click', () => {
      const correct = index === currentQuiz.answer;
      btn.classList.add(correct ? 'correct' : 'wrong');
      feedback.textContent = correct ? currentQuiz.explanation + ' +10 XP' : 'Inte riktigt. Försök igen eller ta en ny fråga.';
      if (correct) {
        state.xp += 10;
        updateStreak();
        saveState();
        renderStats();
        confetti('✨');
        setTimeout(renderQuiz, 900);
      }
    }, { once: true });
    options.appendChild(btn);
  });
}

let duelTimer = null;
let duelTimeLeft = 30;
let duelScore = 0;
let duelActive = false;
let duelQuestion = null;

function renderDuelQuestion() {
  duelQuestion = randomQuestion();
  document.getElementById('duelQuestion').textContent = duelQuestion.question;
  const duelOptions = document.getElementById('duelOptions');
  duelOptions.innerHTML = '';
  duelQuestion.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.addEventListener('click', () => {
      if (!duelActive) return;
      if (index === duelQuestion.answer) {
        duelScore += 1;
        state.xp += 5;
        document.getElementById('duelScore').textContent = `Poäng: ${duelScore}`;
        renderStats();
        renderDuelQuestion();
      } else {
        duelTimeLeft = Math.max(0, duelTimeLeft - 3);
        document.getElementById('duelTimer').textContent = `${duelTimeLeft}s`;
      }
      saveState();
    });
    duelOptions.appendChild(btn);
  });
}

function startDuel() {
  duelActive = true;
  duelTimeLeft = 30;
  duelScore = 0;
  updateStreak();
  document.getElementById('duelScore').textContent = 'Poäng: 0';
  document.getElementById('duelTimer').textContent = '30s';
  renderDuelQuestion();
  clearInterval(duelTimer);
  duelTimer = setInterval(() => {
    duelTimeLeft -= 1;
    document.getElementById('duelTimer').textContent = `${duelTimeLeft}s`;
    if (duelTimeLeft <= 0) {
      clearInterval(duelTimer);
      duelActive = false;
      document.getElementById('duelQuestion').textContent = `Tiden är slut. Du fick ${duelScore} poäng.`;
      state.xp += duelScore * 2;
      saveState();
      renderStats();
      confetti('🏆');
    }
  }, 1000);
}

function renderBadges() {
  const badgeList = document.getElementById('badgeList');
  badgeList.innerHTML = '';
  badges.forEach((badge) => {
    const el = document.createElement('div');
    const unlocked = state.completed.length >= badge.need;
    el.className = `badge ${unlocked ? '' : 'locked'}`;
    el.innerHTML = `<strong>${badge.icon} ${badge.name}</strong><span>${unlocked ? 'Upplåst' : `Klara ${badge.need} lektioner`}</span>`;
    badgeList.appendChild(el);
  });
}

function bindTabs() {
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });
}

function bindControls() {
  document.getElementById('startDuelBtn').addEventListener('click', startDuel);
  document.getElementById('resetBtn').addEventListener('click', () => {
    localStorage.removeItem('pykul-state');
    location.reload();
  });
}

function renderAll() {
  renderStats();
  renderLessons();
  renderQuiz();
  renderBadges();
}

bindTabs();
bindControls();
renderAll();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
