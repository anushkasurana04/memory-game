let board = [];
let flipped = [];
let matched = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let locked = false;

async function startGame() {
  clearInterval(timerInterval);
  moves = 0; matched = 0; timer = 0;
  flipped = []; locked = false;
  document.getElementById('moves').textContent = 0;
  document.getElementById('pairs').textContent = '0 / 8';
  document.getElementById('timer').textContent = '0s';
  document.getElementById('win-screen').classList.remove('show');

  const res = await fetch('/new-game');
  const data = await res.json();
  board = data.board;
  renderBoard();

  timerInterval = setInterval(() => {
    timer++;
    document.getElementById('timer').textContent = timer + 's';
  }, 1000);
}

function renderBoard() {
  const el = document.getElementById('board');
  el.innerHTML = '';
  board.forEach((emoji, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-front">❓</div>
      <div class="card-back">${emoji}</div>`;
    card.onclick = () => flipCard(card, i);
    el.appendChild(card);
  });
}

function flipCard(card, index) {
  if (locked || card.classList.contains('flipped') || card.classList.contains('matched')) return;
  card.classList.add('flipped');
  flipped.push({ card, index });

  if (flipped.length === 2) {
    locked = true;
    moves++;
    document.getElementById('moves').textContent = moves;

    const [a, b] = flipped;
    if (board[a.index] === board[b.index]) {
      a.card.classList.add('matched');
      b.card.classList.add('matched');
      matched++;
      document.getElementById('pairs').textContent = matched + ' / 8';
      flipped = [];
      locked = false;
      if (matched === 8) {
        clearInterval(timerInterval);
        setTimeout(() => {
          document.getElementById('win-stats').textContent =
            `You finished in ${moves} moves and ${timer} seconds!`;
          document.getElementById('win-screen').classList.add('show');
        }, 600);
      }
    } else {
      setTimeout(() => {
        a.card.classList.remove('flipped');
        b.card.classList.remove('flipped');
        flipped = [];
        locked = false;
      }, 900);
    }
  }
}

startGame();