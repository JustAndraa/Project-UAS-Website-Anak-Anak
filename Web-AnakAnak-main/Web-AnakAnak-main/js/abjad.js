/* ==========================================================================
   Taman Pintar - Data 26 Huruf A-Z, Web Speech API & Mode Tebak Kata
   ========================================================================== */
(function () {
  // Ganti path 'image' di bawah jika sudah menggunakan file gambar PNG/JPG asli
  const ABJAD_DATA = [
    { letter: 'A', word: 'Apple', indo: 'Apel', image: 'assets/images/abjad/a-apple.svg' },
    { letter: 'B', word: 'Ball', indo: 'Bola', image: 'assets/images/abjad/b-ball.svg' },
    { letter: 'C', word: 'Cat', indo: 'Kucing', image: 'assets/images/abjad/c-cat.svg' },
    { letter: 'D', word: 'Duck', indo: 'Bebek', image: 'assets/images/abjad/d-duck.svg' },
    { letter: 'E', word: 'Elephant', indo: 'Gajah', image: 'assets/images/abjad/e-elephant.svg' },
    { letter: 'F', word: 'Fish', indo: 'Ikan', image: 'assets/images/abjad/f-fish.svg' },
    { letter: 'G', word: 'Grapes', indo: 'Anggur', image: 'assets/images/abjad/g-grapes.svg' },
    { letter: 'H', word: 'House', indo: 'Rumah', image: 'assets/images/abjad/h-house.svg' },
    { letter: 'I', word: 'Ice Cream', indo: 'Es Krim', image: 'assets/images/abjad/i-ice-cream.svg' },
    { letter: 'J', word: 'Juice', indo: 'Jus', image: 'assets/images/abjad/j-juice.svg' },
    { letter: 'K', word: 'Kite', indo: 'Layang-layang', image: 'assets/images/abjad/k-kite.svg' },
    { letter: 'L', word: 'Lion', indo: 'Singa', image: 'assets/images/abjad/l-lion.svg' },
    { letter: 'M', word: 'Moon', indo: 'Bulan', image: 'assets/images/abjad/m-moon.svg' },
    { letter: 'N', word: 'Nest', indo: 'Sarang', image: 'assets/images/abjad/n-nest.svg' },
    { letter: 'O', word: 'Orange', indo: 'Jeruk', image: 'assets/images/abjad/o-orange.svg' },
    { letter: 'P', word: 'Penguin', indo: 'Pinguin', image: 'assets/images/abjad/p-penguin.svg' },
    { letter: 'Q', word: 'Queen', indo: 'Ratu', image: 'assets/images/abjad/q-queen.svg' },
    { letter: 'R', word: 'Rainbow', indo: 'Pelangi', image: 'assets/images/abjad/r-rainbow.svg' },
    { letter: 'S', word: 'Sun', indo: 'Matahari', image: 'assets/images/abjad/s-sun.svg' },
    { letter: 'T', word: 'Tree', indo: 'Pohon', image: 'assets/images/abjad/t-tree.svg' },
    { letter: 'U', word: 'Umbrella', indo: 'Payung', image: 'assets/images/abjad/u-umbrella.svg' },
    { letter: 'V', word: 'Violin', indo: 'Biola', image: 'assets/images/abjad/v-violin.svg' },
    { letter: 'W', word: 'Whale', indo: 'Paus', image: 'assets/images/abjad/w-whale.svg' },
    { letter: 'X', word: 'Xylophone', indo: 'Xilofon', image: 'assets/images/abjad/x-xylophone.svg' },
    { letter: 'Y', word: 'Yo-yo', indo: 'Yoyo', image: 'assets/images/abjad/y-yo-yo.svg' },
    { letter: 'Z', word: 'Zebra', indo: 'Zebra', image: 'assets/images/abjad/z-zebra.svg' },
  ];

  const CHIP_COLORS = [
    '#ffadad', '#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#bdb2ff', '#ffc6ff',
  ];

  const BUBBLE_TEXT = {
    learn: 'Klik speaker untuk mendengar!',
    quiz: 'Dengarkan katanya, lalu ketik huruf yang kosong!',
  };

  // ---------- Elemen mode Belajar ----------
  const bigLetterEl = document.getElementById('big-letter');
  const objectImgEl = document.getElementById('object-img');
  const wordEnEl = document.getElementById('word-en');
  const wordIdEl = document.getElementById('word-id');
  const flashcardEl = document.getElementById('flashcard');
  const speakerBtnEl = document.getElementById('speaker-btn');
  const prevBtnEl = document.getElementById('prev-btn');
  const nextBtnEl = document.getElementById('next-btn');
  const lettersStripEl = document.getElementById('letters-strip');

  // ---------- Elemen mode Tebak Kata ----------
  const modeLearnBtnEl = document.getElementById('mode-learn');
  const modeQuizBtnEl = document.getElementById('mode-quiz');
  const rabbitBubbleEl = document.getElementById('rabbit-bubble');
  const quizCardEl = document.getElementById('quiz-card');
  const quizLetterEl = document.getElementById('quiz-letter');
  const quizImgEl = document.getElementById('quiz-img');
  const quizSlotsEl = document.getElementById('quiz-slots');
  const quizFeedbackEl = document.getElementById('quiz-feedback');
  const quizKeyboardEl = document.getElementById('quiz-keyboard');
  const quizSpeakerBtnEl = document.getElementById('quiz-speaker-btn');
  const hintBtnEl = document.getElementById('hint-btn');
  const quizNextBtnEl = document.getElementById('quiz-next-btn');

  let currentIndex = 0;
  let mode = 'learn'; // 'learn' | 'quiz'
  let quiz = { slots: [], pos: -1, done: false };
  let autoSpeakTimer = null;

  /* ------------------------------------------------------------------
     Suara (Web Speech API)
     Mengembalikan true jika suara berhasil diputar.
     ------------------------------------------------------------------ */
  function speak(text, buttonEl) {
    if (window.TamanAudio && window.TamanAudio.isMuted()) {
      return false;
    }
    if (!('speechSynthesis' in window)) {
      return false;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    utterance.pitch = 1.1;

    if (buttonEl) {
      buttonEl.classList.add('is-speaking');
      utterance.onend = () => buttonEl.classList.remove('is-speaking');
      utterance.onerror = () => buttonEl.classList.remove('is-speaking');
    }

    window.speechSynthesis.speak(utterance);
    return true;
  }

  function speakCurrentLetter() {
    const item = ABJAD_DATA[currentIndex];
    speak(`${item.letter} is for ${item.word}`, speakerBtnEl);
  }

  function speakQuizWord() {
    const item = ABJAD_DATA[currentIndex];
    const ok = speak(item.word, quizSpeakerBtnEl);
    if (!ok) {
      setFeedback('Suara sedang mati. Tekan tombol 🔊 di atas untuk menyalakan.', '');
    }
  }

  /* ------------------------------------------------------------------
     Mode Tebak Kata
     Aturan: huruf pertama sudah terisi. Anak mengetik huruf berikutnya
     satu per satu; hanya huruf yang benar yang diterima.
     Spasi (Ice Cream) dan tanda hubung (Yo-yo) otomatis ditampilkan.
     ------------------------------------------------------------------ */
  function setFeedback(text, tone) {
    quizFeedbackEl.textContent = text;
    quizFeedbackEl.classList.toggle('is-good', tone === 'good');
    quizFeedbackEl.classList.toggle('is-bad', tone === 'bad');
  }

  function nextOpenIndex(from) {
    for (let i = from; i < quiz.slots.length; i++) {
      if (quiz.slots[i].type === 'letter' && !quiz.slots[i].filled) {
        return i;
      }
    }
    return -1;
  }

  function buildQuiz() {
    const item = ABJAD_DATA[currentIndex];

    quiz = { slots: [], pos: -1, done: false };
    Array.from(item.word).forEach((ch) => {
      if (/[A-Za-z]/.test(ch)) {
        quiz.slots.push({ type: 'letter', char: ch.toUpperCase(), filled: false });
      } else if (ch === ' ') {
        quiz.slots.push({ type: 'space', char: ' ' });
      } else {
        quiz.slots.push({ type: 'symbol', char: ch });
      }
    });

    quiz.slots[0].filled = true; // huruf pertama jadi petunjuk
    quiz.pos = nextOpenIndex(0);

    quizLetterEl.textContent = item.letter;
    quizImgEl.src = item.image;
    quizCardEl.classList.remove('is-done');
    hintBtnEl.hidden = false;
    quizNextBtnEl.hidden = true;

    renderSlots(0);
    setFeedback('Dengarkan katanya, lalu ketik huruf yang kosong.', '');
  }

  function renderSlots(newIndex) {
    quizSlotsEl.innerHTML = '';
    quiz.slots.forEach((slot, idx) => {
      const el = document.createElement('span');

      if (slot.type === 'space') {
        el.className = 'slot-gap';
        el.setAttribute('aria-hidden', 'true');
      } else if (slot.type === 'symbol') {
        el.className = 'slot slot-symbol';
        el.textContent = slot.char;
      } else {
        el.className = 'slot';
        el.dataset.index = String(idx);
        if (slot.filled) {
          el.textContent = slot.char;
          el.classList.add(idx === 0 ? 'is-given' : 'is-filled');
        } else {
          el.setAttribute('aria-label', 'Huruf kosong');
          if (idx === quiz.pos) el.classList.add('is-current');
        }
        if (idx === newIndex && idx !== 0) el.classList.add('is-new');
      }

      quizSlotsEl.appendChild(el);
    });
  }

  function handleGuess(letter, isHint) {
    if (mode !== 'quiz' || quiz.done || quiz.pos === -1) {
      return;
    }

    const item = ABJAD_DATA[currentIndex];
    const slot = quiz.slots[quiz.pos];

    if (letter.toUpperCase() === slot.char) {
      slot.filled = true;
      const filledIndex = quiz.pos;
      quiz.pos = nextOpenIndex(filledIndex + 1);
      renderSlots(filledIndex);
      if (window.TamanAudio) window.TamanAudio.playPop();

      if (quiz.pos === -1) {
        finishQuiz(item);
      } else if (isHint) {
        setFeedback(`Bantuan: huruf berikutnya adalah ${slot.char}.`, '');
      } else {
        setFeedback('Benar! Lanjut ke huruf berikutnya.', 'good');
      }
    } else {
      const slotEl = quizSlotsEl.querySelector(`[data-index="${quiz.pos}"]`);
      if (slotEl) {
        slotEl.classList.remove('is-wrong');
        void slotEl.offsetWidth;
        slotEl.classList.add('is-wrong');
        setTimeout(() => slotEl.classList.remove('is-wrong'), 450);
      }
      setFeedback('Belum tepat. Coba huruf lain ya!', 'bad');
    }
  }

  function finishQuiz(item) {
    quiz.done = true;
    quizCardEl.classList.add('is-done');
    hintBtnEl.hidden = true;
    quizNextBtnEl.hidden = false;
    quizNextBtnEl.focus();
    setFeedback(`Hebat! ${item.word} artinya ${item.indo} 🎉`, 'good');
    speak(`Great job! ${item.word}`, quizSpeakerBtnEl);
  }

  function buildKeyboard() {
    quizKeyboardEl.innerHTML = '';
    ABJAD_DATA.forEach((item) => {
      const key = document.createElement('button');
      key.type = 'button';
      key.className = 'key-btn';
      key.textContent = item.letter;
      key.setAttribute('aria-label', `Ketik huruf ${item.letter}`);
      key.addEventListener('click', () => handleGuess(item.letter, false));
      quizKeyboardEl.appendChild(key);
    });
  }

  /* ------------------------------------------------------------------
     Ganti mode Belajar <-> Tebak Kata
     ------------------------------------------------------------------ */
  function setMode(newMode) {
    mode = newMode;
    const isQuiz = mode === 'quiz';

    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    clearTimeout(autoSpeakTimer);

    flashcardEl.hidden = isQuiz;
    quizCardEl.hidden = !isQuiz;
    rabbitBubbleEl.textContent = BUBBLE_TEXT[mode];

    modeLearnBtnEl.setAttribute('aria-pressed', String(!isQuiz));
    modeQuizBtnEl.setAttribute('aria-pressed', String(isQuiz));
    modeLearnBtnEl.classList.toggle('btn-yellow', !isQuiz);
    modeLearnBtnEl.classList.toggle('btn-blue', isQuiz);
    modeQuizBtnEl.classList.toggle('btn-yellow', isQuiz);
    modeQuizBtnEl.classList.toggle('btn-blue', !isQuiz);

    if (isQuiz) {
      buildQuiz();
      quizCardEl.classList.remove('pop-in');
      void quizCardEl.offsetWidth;
      quizCardEl.classList.add('pop-in');
      autoSpeakTimer = setTimeout(speakQuizWord, 300);
    }
  }

  /* ------------------------------------------------------------------
     Render huruf (dipakai kedua mode)
     ------------------------------------------------------------------ */
  function renderLetter(index, shouldPop) {
    currentIndex = (index + ABJAD_DATA.length) % ABJAD_DATA.length;
    const item = ABJAD_DATA[currentIndex];

    bigLetterEl.textContent = item.letter;
    objectImgEl.src = item.image;
    objectImgEl.alt = `${item.word} (${item.indo})`;
    wordEnEl.textContent = `${item.letter} is for ${item.word}`;
    wordIdEl.textContent = `(${item.indo})`;

    if (shouldPop) {
      flashcardEl.classList.remove('pop-in');
      void flashcardEl.offsetWidth;
      flashcardEl.classList.add('pop-in');
    }

    if (mode === 'quiz') {
      buildQuiz();
      if (shouldPop) {
        quizCardEl.classList.remove('pop-in');
        void quizCardEl.offsetWidth;
        quizCardEl.classList.add('pop-in');
      }
      clearTimeout(autoSpeakTimer);
      autoSpeakTimer = setTimeout(speakQuizWord, 300);
    }

    const chips = lettersStripEl.querySelectorAll('.letter-chip');
    chips.forEach((chip, idx) => {
      chip.classList.toggle('is-active', idx === currentIndex);
    });
  }

  function buildLettersBar() {
    lettersStripEl.innerHTML = '';
    ABJAD_DATA.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-chip';
      btn.style.background = CHIP_COLORS[idx % CHIP_COLORS.length];
      btn.textContent = item.letter;
      btn.setAttribute('aria-label', `Huruf ${item.letter}`);
      btn.addEventListener('click', () => {
        if (window.TamanAudio) window.TamanAudio.playPop();
        renderLetter(idx, true);
      });
      lettersStripEl.appendChild(btn);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildLettersBar();
    buildKeyboard();
    renderLetter(0, false);

    speakerBtnEl.addEventListener('click', speakCurrentLetter);
    quizSpeakerBtnEl.addEventListener('click', speakQuizWord);

    prevBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLetter(currentIndex - 1, true);
    });

    nextBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLetter(currentIndex + 1, true);
    });

    modeLearnBtnEl.addEventListener('click', () => {
      if (mode !== 'learn') setMode('learn');
    });

    modeQuizBtnEl.addEventListener('click', () => {
      if (mode !== 'quiz') setMode('quiz');
    });

    hintBtnEl.addEventListener('click', () => {
      if (quiz.pos !== -1) handleGuess(quiz.slots[quiz.pos].char, true);
    });

    quizNextBtnEl.addEventListener('click', () => {
      if (window.TamanAudio) window.TamanAudio.playPop();
      renderLetter(currentIndex + 1, true);
    });

    // Keyboard fisik (laptop/PC)
    document.addEventListener('keydown', (e) => {
      if (mode !== 'quiz' || e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[a-zA-Z]$/.test(e.key)) {
        handleGuess(e.key, false);
      }
    });
  });
})();
