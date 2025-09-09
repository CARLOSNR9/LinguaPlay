const familyWordsList = document.getElementById('family-words-list');
const draggableZones = document.querySelectorAll('.draggable-zone');
const checkTreeBtn = document.getElementById('check-tree-btn');
const treeFeedback = document.getElementById('tree-feedback');
const familyWordFlashcardsGrid = document.getElementById('family-word-flashcards-grid');
const familySentenceFlashcardsGrid = document.getElementById('family-sentence-flashcards-grid');
const loadingBarContainer = document.getElementById('loading-bar-container');
const loadingBar = document.getElementById('loading-bar');
const writingPracticeBox = document.getElementById('writing-practice-box');
const writingPrompt = document.getElementById('writing-prompt');
const writingInput = document.getElementById('writing-input');
const checkButton = document.getElementById('check-button');
const nextWritingButton = document.getElementById('next-writing-button');
const writingFeedback = document.getElementById('writing-feedback');
const pronunciationBox = document.getElementById('pronunciation-box');
const sentenceToRead = document.getElementById('sentence-to-read');
const recordButton = document.getElementById('record-button');
const pronunciationFeedback = document.getElementById('pronunciation-feedback');
const nextSentenceButton = document.getElementById('next-sentence-button');
const familyQuizBox = document.getElementById('family-quiz-box');
const familyQuestionText = document.getElementById('family-question-text');
const familyOptionsContainer = document.getElementById('family-options-container');
const familyFeedback = document.getElementById('family-feedback');
const familyNextBtn = document.getElementById('family-next-btn');

const familyWords = [
    { word: 'Grandfather', spanish: 'Abuelo' },
    { word: 'Grandmother', spanish: 'Abuela' },
    { word: 'Father', spanish: 'Padre' },
    { word: 'Mother', spanish: 'Madre' },
    { word: 'Brother', spanish: 'Hermano' },
    { word: 'Sister', spanish: 'Hermana' }
];

const flashcardWords = [
    { spanish: 'Padre', english: 'Father' },
    { spanish: 'Madre', english: 'Mother' },
    { spanish: 'Hermano', english: 'Brother' },
    { spanish: 'Hermana', english: 'Sister' },
    { spanish: 'Abuelo', english: 'Grandfather' },
    { spanish: 'Abuela', english: 'Grandmother' },
    { spanish: 'Tía', english: 'Aunt' },
    { spanish: 'Tío', english: 'Uncle' },
    { spanish: 'Hijo', english: 'Son' },
    { spanish: 'Hija', english: 'Daughter' }
];

const flashcardSentences = [
    { spanish: 'Mi padre es un doctor.', english: 'My father is a doctor.' },
    { spanish: 'Mi madre es muy amable.', english: 'My mother is very kind.' },
    { spanish: 'Mi hermana vive en Londres.', english: 'My sister lives in London.' },
    { spanish: 'Mi abuelo ama la jardinería.', english: 'My grandfather loves gardening.' },
    { spanish: 'Visito a mi abuela cada fin de semana.', english: 'I visit my grandmother every weekend.' },
    { spanish: 'Mi tía es una profesora.', english: 'My aunt is a teacher.' },
    { spanish: 'Juego con mi tío.', english: 'I play with my uncle.' },
    { spanish: 'Ellos tienen un hijo llamado Alex.', english: 'They have a son named Alex.' },
    { spanish: 'Ella tiene una hija.', english: 'She has a daughter.' },
    { spanish: 'Mi primo es mi mejor amigo.', english: 'My cousin is my best friend.' }
];

const writingPrompts = [
    { prompt: 'My mother\'s mother is my _______.', answer: 'grandmother' },
    { prompt: 'My father\'s son is my _______.', answer: 'brother' },
    { prompt: 'My uncle\'s daughter is my _______.', answer: 'cousin' },
    { prompt: 'My father\'s father is my _______.', answer: 'grandfather' },
    { prompt: 'Mi hermano. (Traduce al inglés)', answer: 'my brother' },
    { prompt: 'My sister is older than my _______.', answer: 'brother' },
    { prompt: 'My parents have a _______.', answer: 'daughter' },
    { prompt: 'My aunt and _______ are coming to visit.', answer: 'uncle' },
    { prompt: 'My mother\'s brother is my _______.', answer: 'uncle' },
    { prompt: 'My father\'s sister is my _______.', answer: 'aunt' }
];

const quizQuestions = [
    {
        question: '¿Qué es un "family tree"?',
        options: ['Un tipo de planta.', 'Un diagrama de relaciones familiares.', 'Un juego de palabras.', 'Un árbol real.'],
        answer: 'Un diagrama de relaciones familiares.'
    },
    {
        question: 'El padre de tu padre es tu...',
        options: ['Uncle', 'Grandfather', 'Brother', 'Father'],
        answer: 'Grandfather'
    },
    {
        question: '¿Qué palabra significa "hermana"?',
        options: ['Mother', 'Daughter', 'Sister', 'Aunt'],
        answer: 'Sister'
    },
    {
        question: 'La hija de tu tía es tu...',
        options: ['Sister', 'Mother', 'Cousin', 'Daughter'],
        answer: 'Cousin'
    },
    {
        question: '¿Qué significa "son"?',
        options: ['Hijo', 'Hermano', 'Padre', 'Abuelo'],
        answer: 'Hijo'
    },
];

const pronunciationSentences = [
    'My father is a doctor.',
    'I have one brother and one sister.',
    'My grandmother loves gardening.',
    'My cousin is my best friend.',
    'She has a daughter named Ana.'
];

const pronunciationGuide = {
    'my': { phonetic: 'mai', translation: 'mi' },
    'father': { phonetic: 'fader', translation: 'padre' },
    'is': { phonetic: 'is', translation: 'es' },
    'a': { phonetic: 'a', translation: 'un' },
    'doctor': { phonetic: 'doctor', translation: 'doctor' },
    'i': { phonetic: 'Ai', translation: 'yo' },
    'have': { phonetic: 'jav', translation: 'tengo' },
    'one': { phonetic: 'wan', translation: 'uno/a' },
    'brother': { phonetic: 'broder', translation: 'hermano' },
    'and': { phonetic: 'and', translation: 'y' },
    'sister': { phonetic: 'sister', translation: 'hermana' },
    'grandmother': { phonetic: 'grandmoder', translation: 'abuela' },
    'loves': { phonetic: 'lovs', translation: 'ama' },
    'gardening': { phonetic: 'gardening', translation: 'jardinería' },
    'cousin': { phonetic: 'cusin', translation: 'primo/a' },
    'best': { phonetic: 'best', translation: 'mejor' },
    'friend': { phonetic: 'frend', translation: 'amigo/a' },
    'she': { phonetic: 'shi', translation: 'ella' },
    'has': { phonetic: 'jas', translation: 'tiene' },
    'daughter': { phonetic: 'doter', translation: 'hija' },
    'named': { phonetic: 'neimd', translation: 'llamada' },
    'ana': { phonetic: 'ana', translation: 'ana' }
};

let currentWritingIndex = 0;
let currentQuizIndex = 0;
let quizScore = 0;
let currentPronunciationSentence = '';
let currentSentenceIndex = 0;
let draggedItem = null;

function speak(text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Lógica de Flashcards
function createFlashcards(dataArray, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    dataArray.forEach(item => {
        const cardContainer = document.createElement('div');
        cardContainer.classList.add('flashcard-container');
        const card = document.createElement('div');
        card.classList.add('flashcard');
        const cardFront = document.createElement('div');
        cardFront.classList.add('flashcard-front');
        cardFront.innerHTML = `<h3>${item.spanish}</h3>`;
        const cardBack = document.createElement('div');
        cardBack.classList.add('flashcard-back');
        cardBack.innerHTML = `<h3>${item.english}</h3>`;
        card.appendChild(cardFront);
        card.appendChild(cardBack);
        cardContainer.addEventListener('mouseenter', () => {
            card.classList.add('flipped');
            speak(item.english);
        });
        cardContainer.addEventListener('mouseleave', () => {
            card.classList.remove('flipped');
            window.speechSynthesis.cancel();
        });
        cardContainer.appendChild(card);
        container.appendChild(cardContainer);
    });
}

// Lógica de Completar Oraciones
function startWritingPractice() {
    shuffle(writingPrompts);
    currentWritingIndex = 0;
    showWritingPrompt();
}

function showWritingPrompt() {
    const currentPrompt = writingPrompts[currentWritingIndex];
    writingPrompt.textContent = currentPrompt.prompt;
    writingInput.value = '';
    writingInput.disabled = false;
    writingFeedback.textContent = '';
    checkButton.style.display = 'inline-block';
    nextWritingButton.style.display = 'none';
}

function checkAnswer() {
    const userAnswer = writingInput.value.trim().toLowerCase();
    const correctAnswer = writingPrompts[currentWritingIndex].answer.toLowerCase();
    if (userAnswer === correctAnswer) {
        writingFeedback.textContent = '¡Correcto! 🎉';
        writingFeedback.style.color = '#28a745';
        writingInput.disabled = true;
        checkButton.style.display = 'none';
        nextWritingButton.style.display = 'block';
    } else {
        writingFeedback.textContent = `Incorrecto. La respuesta es: "${correctAnswer}" 😥`;
        writingFeedback.style.color = '#dc3545';
    }
}

checkButton.addEventListener('click', checkAnswer);
nextWritingButton.addEventListener('click', () => {
    currentWritingIndex++;
    if (currentWritingIndex < writingPrompts.length) {
        showWritingPrompt();
    } else {
        writingFeedback.textContent = '¡Has completado la práctica de escritura!';
        writingFeedback.style.color = '#007bff';
        writingInput.style.display = 'none';
        checkButton.style.display = 'none';
        nextWritingButton.style.display = 'none';
        writingPrompt.textContent = '';
    }
});

// Lógica de Pronunciación
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recordButton.addEventListener('click', () => {
        pronunciationFeedback.textContent = 'Escuchando... di la frase ahora.';
        recordButton.disabled = true;
        recordButton.textContent = 'Grabando...';
        recognition.start();
    });
    recognition.addEventListener('result', (event) => {
        const transcript = event.results[0][0].transcript;
        console.log('Lo que el sistema escuchó:', transcript);
        checkPronunciation(transcript);
    });
    recognition.addEventListener('end', () => {
        recordButton.disabled = false;
        recordButton.textContent = 'Grabar';
    });
    recognition.addEventListener('error', (event) => {
        pronunciationFeedback.textContent = `Error: ${event.error}. Asegúrate de que el navegador tenga permiso para usar el micrófono.`;
        recordButton.disabled = false;
        recordButton.textContent = 'Grabar';
    });
} else {
    pronunciationFeedback.textContent = 'Tu navegador no soporta el reconocimiento de voz. Te recomendamos usar Chrome o Firefox.';
}

function checkPronunciation(spokenText) {
    const cleanedSpokenText = spokenText.toLowerCase().trim();
    const cleanedOriginalText = currentPronunciationSentence.toLowerCase().trim();
    const score = calculateAccuracy(cleanedSpokenText, cleanedOriginalText);
    if (score >= 80) {
        pronunciationFeedback.textContent = '¡Excelente! Lo pronunciaste a la perfección. 🎉';
        pronunciationFeedback.style.color = '#28a745';
        nextSentenceButton.style.display = 'inline-block';
    } else {
        let feedbackHtml = `Lo intentaste bien, pero la frase era: "${currentPronunciationSentence}".`;
        const fullTranslation = flashcardSentences.find(s => s.english.toLowerCase() === cleanedOriginalText)?.spanish || 'Traducción no disponible';
        feedbackHtml += ` (${fullTranslation})`;
        feedbackHtml += getDetailedFeedback(cleanedSpokenText, cleanedOriginalText);
        feedbackHtml += `<br>Tu precisión fue del ${score}%. ¡Inténtalo de nuevo!`;
        pronunciationFeedback.innerHTML = feedbackHtml;
        pronunciationFeedback.style.color = '#dc3545';
        nextSentenceButton.style.display = 'none';
    }
}

function calculateAccuracy(spoken, original) {
    const wordsSpoken = spoken.split(' ');
    const wordsOriginal = original.split(' ');
    let correctWords = 0;
    wordsOriginal.forEach((word, index) => {
        const cleanWord = word.replace(/[.,]/g, '');
        if (wordsSpoken[index] && wordsSpoken[index].toLowerCase() === cleanWord.toLowerCase()) {
            correctWords++;
        }
    });
    return Math.round((correctWords / wordsOriginal.length) * 100);
}

function getDetailedFeedback(spoken, original) {
    const wordsSpoken = spoken.split(' ');
    const wordsOriginal = original.split(' ');
    let feedbackHtml = '<br><strong>Palabras a practicar:</strong><br>';
    wordsOriginal.forEach((word, index) => {
        const cleanWord = word.replace(/[.,!?]/g, '');
        if (!wordsSpoken[index] || wordsSpoken[index].toLowerCase() !== cleanWord.toLowerCase()) {
            const pronunciation = pronunciationGuide[cleanWord]?.phonetic || 'no disponible';
            const translation = pronunciationGuide[cleanWord]?.translation || 'no disponible';
            feedbackHtml += `<p>• ${cleanWord} (se pronuncia: <i>${translation}</i> | significado: ${pronunciation}) <button onclick="speak('${cleanWord}')" class="audio-small-button">🔊</button></p>`;
        }
    });
    return feedbackHtml;
}

function setSentence(index) {
    currentPronunciationSentence = pronunciationSentences[index];
    sentenceToRead.innerHTML = `<span class="sentence-index">${index + 1} de ${pronunciationSentences.length}.</span> ${currentPronunciationSentence}`;
    pronunciationFeedback.textContent = '';
    nextSentenceButton.style.display = 'none';
}

nextSentenceButton.addEventListener('click', () => {
    currentSentenceIndex++;
    if (currentSentenceIndex < pronunciationSentences.length) {
        setSentence(currentSentenceIndex);
    } else {
        sentenceToRead.innerHTML = '¡Has completado todas las oraciones! 🎉';
        pronunciationFeedback.textContent = 'Puedes reiniciar la página para practicar de nuevo.';
        recordButton.style.display = 'none';
        nextSentenceButton.style.display = 'none';
    }
});

// Lógica del Quiz
function startQuiz() {
    shuffle(quizQuestions);
    currentQuizIndex = 0;
    quizScore = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    const currentQuestion = quizQuestions[currentQuizIndex];
    familyQuestionText.textContent = currentQuestion.question;
    familyOptionsContainer.innerHTML = '';
    familyFeedback.textContent = '';
    familyNextBtn.style.display = 'none';
    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkQuizAnswer(option, currentQuestion.answer));
        familyOptionsContainer.appendChild(button);
    });
}

function checkQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#family-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        familyFeedback.textContent = '¡Correcto! 🎉';
        familyFeedback.style.color = '#28a745';
        quizScore++;
    } else {
        familyFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        familyFeedback.style.color = '#dc3545';
    }
    familyNextBtn.style.display = 'block';
}

familyNextBtn.addEventListener('click', () => {
    currentQuizIndex++;
    if (currentQuizIndex < quizQuestions.length) {
        showQuizQuestion();
    } else {
        familyQuestionText.textContent = `¡Quiz completado! Tu puntuación es ${quizScore}/${quizQuestions.length}`;
        familyOptionsContainer.innerHTML = '';
        familyFeedback.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        familyNextBtn.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startQuiz);
        familyOptionsContainer.appendChild(restartBtn);
        quizScore = 0;
    }
});

// Lógica del ejercicio de arrastrar y soltar
function createDraggableWords() {
    shuffle(familyWords);
    familyWordsList.innerHTML = '';
    
    familyWords.forEach(item => {
        const wordElement = document.createElement('div');
        wordElement.textContent = `${item.word} (${item.spanish})`;
        wordElement.classList.add('draggable-word');
        wordElement.setAttribute('draggable', true);
        familyWordsList.appendChild(wordElement);
    });
}

function handleDragStart(e) {
    draggedItem = e.target;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.target.textContent.split(' ')[0]);
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
    e.preventDefault();
    if (e.target.classList.contains('draggable-zone') && e.target.textContent === '') {
        const word = e.dataTransfer.getData('text/plain');
        e.target.textContent = word;
        draggedItem.style.display = 'none';
        e.target.classList.remove('empty');
    }
}

function checkTree() {
    let allCorrect = true;
    draggableZones.forEach(zone => {
        const correctWord = zone.getAttribute('data-label');
        if (zone.textContent.trim() === correctWord) {
            zone.classList.add('correct');
        } else {
            zone.classList.add('incorrect');
            allCorrect = false;
        }
    });

    if (allCorrect) {
        treeFeedback.textContent = '¡Felicidades! 🎉 Has armado el árbol genealógico correctamente.';
        treeFeedback.style.color = '#28a745';
    } else {
        treeFeedback.textContent = 'Hay algunas palabras en el lugar incorrecto. ¡Inténtalo de nuevo! 😥';
        treeFeedback.style.color = '#dc3545';
    }
}

draggableZones.forEach(zone => {
    zone.addEventListener('dragover', handleDragOver);
    zone.addEventListener('drop', handleDrop);
    zone.classList.add('empty');
});

familyWordsList.addEventListener('dragstart', handleDragStart);
checkTreeBtn.addEventListener('click', checkTree);


document.addEventListener('DOMContentLoaded', () => {
    // Simulamos un tiempo de carga para el progreso
    let progress = 0;
    const interval = setInterval(() => {
        progress += 20;
        if (progress > 100) {
            progress = 100;
        }
        loadingBar.style.width = `${progress}%`;
        
        if (progress === 100) {
            clearInterval(interval);
            loadingBarContainer.style.display = 'none';
            // Una vez que se "cargó", mostramos las flashcards
            createFlashcards(flashcardWords, 'family-word-flashcards-grid');
            createFlashcards(flashcardSentences, 'family-sentence-flashcards-grid');
        }
    }, 500);

    createDraggableWords();
    startWritingPractice();
    setSentence(currentSentenceIndex);
    startQuiz();
});