(() => {
  const colors = [
    { name: 'Coral', value: '#f06f61' },
    { name: 'Sunshine', value: '#e9b83f' },
    { name: 'Leaf', value: '#63a66b' },
    { name: 'Ocean', value: '#4e8fc4' },
    { name: 'Violet', value: '#9270bd' },
    { name: 'Rose', value: '#d76d9f' },
  ];
  const length = 6;
  const maxGuesses = 14;
  const secretEl = document.querySelector('#memory-secret');
  const guessesEl = document.querySelector('#memory-guesses');
  const emptyEl = document.querySelector('#memory-empty');
  const currentEl = document.querySelector('#memory-current');
  const paletteEl = document.querySelector('#memory-palette');
  const submitButton = document.querySelector('#memory-submit');
  const clearButton = document.querySelector('#memory-clear');
  const statusEl = document.querySelector('#memory-status');
  const leftEl = document.querySelector('#memory-left');
  const bestEl = document.querySelector('#memory-best');
  const selectionEl = document.querySelector('#memory-selection');
  const winOverlay = document.querySelector('#memory-win-overlay');
  const winCopy = document.querySelector('#memory-win-copy');
  const playAgainButton = document.querySelector('#memory-play-again');
  let secret = [];
  let guess = Array(length).fill(null);
  let selectedSlot = 0;
  let guesses = 0;
  let finished = false;
  let best = Number(localStorage.getItem('memory-best') || 0);

  bestEl.textContent = best ? `${best}/${maxGuesses}` : '—';

  function colorName(index) {
    return index === null ? 'Empty' : colors[index].name;
  }

  function makeSlot(index, options = {}) {
    const slot = document.createElement(options.button ? 'button' : 'span');
    slot.className = `memory-peg${index === null ? ' empty' : ''}${options.selected ? ' selected' : ''}`;
    if (options.button) {
      slot.type = 'button';
      slot.setAttribute('aria-label', `Slot ${options.position + 1}: ${colorName(index)}${options.selected ? ', selected' : ''}`);
      slot.addEventListener('click', () => {
        selectedSlot = options.position;
        renderCurrent();
      });
    } else {
      slot.setAttribute('aria-label', colorName(index));
    }
    if (index !== null) {
      slot.style.setProperty('--peg-color', colors[index].value);
      slot.textContent = '';
    }
    return slot;
  }

  function renderSecret(reveal = false) {
    secretEl.replaceChildren(...secret.map((value, i) => {
      const peg = document.createElement('span');
      peg.className = `memory-peg${reveal ? '' : ' concealed'}`;
      peg.setAttribute('aria-label', reveal ? `Slot ${i + 1}: ${colorName(value)}` : `Slot ${i + 1}: hidden`);
      if (reveal) peg.style.setProperty('--peg-color', colors[value].value);
      return peg;
    }));
  }

  function renderCurrent() {
    currentEl.replaceChildren(...guess.map((value, i) => makeSlot(value, { button: true, position: i, selected: !finished && i === selectedSlot })));
    const nextEmpty = guess.findIndex(value => value === null);
    selectionEl.textContent = finished ? 'Start a new game to play again' : nextEmpty < 0 ? 'Ready to submit' : `Choose a color for slot ${Math.max(selectedSlot, nextEmpty) + 1}`;
    submitButton.disabled = finished || guess.some(value => value === null);
    clearButton.disabled = finished || guess.every(value => value === null);
  }

  function renderPalette() {
    paletteEl.replaceChildren(...colors.map((color, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'memory-swatch';
      button.style.setProperty('--swatch-color', color.value);
      button.setAttribute('aria-label', color.name);
      button.title = color.name;
      button.disabled = finished;
      button.addEventListener('click', () => {
        const target = selectedSlot;
        guess[target] = i;
        const nextEmpty = guess.findIndex((value, j) => value === null && j > target);
        const firstEmpty = guess.findIndex(value => value === null);
        selectedSlot = nextEmpty >= 0 ? nextEmpty : firstEmpty >= 0 ? firstEmpty : length - 1;
        renderCurrent();
      });
      return button;
    }));
  }

  function makeGuessRow(values, score, number) {
    const row = document.createElement('div');
    row.className = 'memory-guess-row';
    const label = document.createElement('span');
    label.className = 'memory-guess-number';
    label.textContent = String(number).padStart(2, '0');
    const pegs = document.createElement('div');
    pegs.className = 'memory-row';
    pegs.setAttribute('aria-label', `Guess ${number}: ${values.map(colorName).join(', ')}`);
    pegs.replaceChildren(...values.map(value => makeSlot(value)));
    const result = document.createElement('span');
    result.className = 'memory-result';
    result.textContent = `${score} right`;
    result.setAttribute('aria-label', `${score} colors in the right spot`);
    row.append(label, pegs, result);
    return row;
  }

  function startGame() {
    winOverlay.classList.remove('show');
    winOverlay.setAttribute('aria-hidden', 'true');
    secret = Array.from({ length }, () => Math.floor(Math.random() * colors.length));
    guess = Array(length).fill(null);
    selectedSlot = 0;
    guesses = 0;
    finished = false;
    guessesEl.replaceChildren();
    emptyEl.hidden = false;
    leftEl.textContent = String(maxGuesses);
    statusEl.textContent = `${maxGuesses} guesses available`;
    renderSecret(false);
    renderPalette();
    renderCurrent();
  }

  submitButton.addEventListener('click', () => {
    if (finished || guess.some(value => value === null)) return;
    guesses += 1;
    const correct = guess.reduce((count, value, index) => count + (value === secret[index] ? 1 : 0), 0);
    guessesEl.append(makeGuessRow(guess, correct, guesses));
    emptyEl.hidden = true;
    leftEl.textContent = String(maxGuesses - guesses);
    if (correct === length) {
      finished = true;
      statusEl.textContent = `Solved in ${guesses} ${guesses === 1 ? 'guess' : 'guesses'}!`;
      if (!best || guesses < best) {
        best = guesses;
        localStorage.setItem('memory-best', String(best));
        bestEl.textContent = `${best}/${maxGuesses}`;
      }
      renderSecret(true);
      winCopy.textContent = `You solved the pattern in ${guesses} ${guesses === 1 ? 'guess' : 'guesses'}. Great job!`;
      winOverlay.classList.add('show');
      winOverlay.setAttribute('aria-hidden', 'false');
      playAgainButton.focus();
    } else if (guesses === maxGuesses) {
      finished = true;
      statusEl.textContent = 'No guesses left — pattern revealed';
      renderSecret(true);
    } else {
      statusEl.textContent = `${correct} in the right spot · ${maxGuesses - guesses} left`;
    }
    guess = Array(length).fill(null);
    selectedSlot = 0;
    renderPalette();
    renderCurrent();
  });

  clearButton.addEventListener('click', () => {
    guess = Array(length).fill(null);
    selectedSlot = 0;
    renderCurrent();
  });

  document.querySelector('#memory-new').addEventListener('click', startGame);
  playAgainButton.addEventListener('click', startGame);
  renderPalette();
  startGame();
})();
