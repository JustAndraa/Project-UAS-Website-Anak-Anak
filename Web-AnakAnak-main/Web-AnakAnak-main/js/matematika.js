/* ==========================================================================
   Taman Pintar - Logika Game Matematika Seru!
   ========================================================================== */
(function () {
  // Ganti path ini jika sudah menggunakan file PNG/JPG asli untuk objek apel
  const APPLE_IMAGE_SRC = 'assets/images/apel.svg';

  const visualEquationEl = document.getElementById('visual-equation');
  const numericEquationEl = document.getElementById('numeric-equation');
  const choicesRowEl = document.getElementById('choices-row');
  const starScoreEl = document.getElementById('star-score');
  const lionMascotEl = document.getElementById('lion-mascot');
  const lionBubbleEl = document.getElementById('lion-bubble');
  const confettiLayerEl = document.getElementById('confetti-layer');

  let stars = 0;
  let currentAnswer = 0;
  let isTransitioning = false;

  const buttonThemes = ['btn-orange', 'btn-blue', 'btn-purple'];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createAppleGroup(count) {
    const group = document.createElement('div');
    group.className = 'apple-group';
    for (let i = 0; i < count; i += 1) {
      const img = document.createElement('img');
      img.src = APPLE_IMAGE_SRC;
      img.alt = 'Apel';
      img.className = 'apple-icon';
      group.appendChild(img);
    }
    return group;
  }

  function generateChoices(correct) {
    const options = new Set([correct]);
    while (options.size < 3) {
      const offset = randInt(-3, 3);
      const candidate = correct + offset;
      if (candidate >= 0 && candidate <= 20 && candidate !== correct) {
        options.add(candidate);
      }
    }
    return shuffleArray(Array.from(options));
  }

  function spawnConfetti() {
    const colors = ['#ff595e', '#ffca3a', '#52d681', '#4ea8de', '#9b5de5', '#ff924c'];
    for (let i = 0; i < 24; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${randInt(5, 95)}vw`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;
      confettiLayerEl.appendChild(piece);
      setTimeout(() => {
        piece.remove();
      }, 1450);
    }
  }

  function nextQuestion() {
    isTransitioning = false;
    const isAddition = Math.random() < 0.5;
    let numA;
    let numB;
    let operatorSymbol;

    if (isAddition) {
      numA = randInt(1, 10);
      numB = randInt(1, 10);
      currentAnswer = numA + numB;
      operatorSymbol = '+';
    } else {
      numA = randInt(2, 10);
      numB = randInt(1, numA - 1);
      currentAnswer = numA - numB;
      operatorSymbol = '−';
    }

    // Render visual apel
    visualEquationEl.innerHTML = '';
    visualEquationEl.appendChild(createAppleGroup(numA));

    const opEl = document.createElement('span');
    opEl.className = 'math-operator';
    opEl.textContent = operatorSymbol;
    visualEquationEl.appendChild(opEl);

    visualEquationEl.appendChild(createAppleGroup(numB));

    const eqEl = document.createElement('span');
    eqEl.className = 'math-operator';
    eqEl.textContent = '=';
    visualEquationEl.appendChild(eqEl);

    const qmEl = document.createElement('span');
    qmEl.className = 'math-question-mark';
    qmEl.textContent = '?';
    visualEquationEl.appendChild(qmEl);

    // Render persamaan angka
    numericEquationEl.textContent = `${numA} apel ${operatorSymbol} ${numB} apel = ?`;
    lionBubbleEl.textContent = 'Ayo hitung apelnya!';

    // Render 3 tombol pilihan
    const choices = generateChoices(currentAnswer);
    choicesRowEl.innerHTML = '';
    choices.forEach((value, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-3d choice-btn ${buttonThemes[idx % buttonThemes.length]} pop-in`;
      btn.textContent = value;
      btn.addEventListener('click', () => handleChoice(btn, value));
      choicesRowEl.appendChild(btn);
    });
  }

  function handleChoice(btn, chosenValue) {
    if (isTransitioning) return;

    if (chosenValue === currentAnswer) {
      isTransitioning = true;
      stars += 1;
      starScoreEl.textContent = stars;
      btn.classList.add('is-correct');
      lionMascotEl.classList.add('celebrate');
      lionBubbleEl.textContent = 'Hebat! Jawabanmu benar! 🎉';

      if (window.TamanAudio) {
        window.TamanAudio.playCorrect();
      }
      spawnConfetti();

      setTimeout(() => {
        lionMascotEl.classList.remove('celebrate');
        nextQuestion();
      }, 1150);
    } else {
      // Getar halus tanpa pesan galak
      btn.classList.remove('is-shaking');
      void btn.offsetWidth;
      btn.classList.add('is-shaking');
      lionBubbleEl.textContent = 'Coba hitung lagi ya! 😊';

      if (window.TamanAudio) {
        window.TamanAudio.playWrong();
      }
    }
  }

  document.addEventListener('DOMContentLoaded', nextQuestion);
})();
