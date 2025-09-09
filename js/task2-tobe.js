const tobeFlashcardsGrid = document.getElementById('tobe-flashcards-grid');
const tobeSentenceFlashcardsGrid = document.getElementById('tobe-sentence-flashcards-grid');
const tobeWritingPrompt = document.getElementById('tobe-writing-prompt');
const tobeWritingInput = document.getElementById('tobe-writing-input');
const tobeCheckButton = document.getElementById('tobe-check-button');
const tobeNextWritingButton = document.getElementById('tobe-next-writing-button');
const tobeWritingFeedback = document.getElementById('tobe-writing-feedback');
const tobeQuizBox = document.getElementById('tobe-quiz-box');
const tobeQuestionText = document.getElementById('tobe-question-text');
const tobeOptionsContainer = document.getElementById('tobe-options-container');
const tobeFeedback = document.getElementById('tobe-feedback');
const tobeNextBtn = document.getElementById('tobe-next-btn');
const tobeSentenceToRead = document.getElementById('tobe-sentence-to-read');
const tobeRecordButton = document.getElementById('tobe-record-button');
const tobePronunciationFeedback = document.getElementById('tobe-pronunciation-feedback');
const tobeNextSentenceButton = document.getElementById('tobe-next-sentence-button');
const conjugationsList = document.getElementById('conjugations-list');
const dropTargets = document.querySelectorAll('.drop-target');
const checkConjugationBtn = document.getElementById('check-conjugation-btn');
const tobeDragDropFeedback = document.getElementById('tobe-drag-drop-feedback');

// Datos para las flashcards de conjugación
const tobeWords = [
    { spanish: 'Yo soy / Yo estoy', english: 'I am' },
    { spanish: 'Tú eres / Tú estás', english: 'You are' },
    { spanish: 'Él es / Él está', english: 'He is' },
    { spanish: 'Ella es / Ella está', english: 'She is' },
    { spanish: 'Eso es / Eso está', english: 'It is' },
    { spanish: 'Nosotros somos / Nosotros estamos', english: 'We are' },
    { spanish: 'Ellos son / Ellos están', english: 'They are' }
];

// Datos para las flashcards de oraciones
const tobeSentences = [
    { spanish: 'Ella es mi hermana.', english: 'She is my sister.' },
    { spanish: 'Ellos son mis amigos.', english: 'They are my friends.' },
    { spanish: 'Yo estoy cansado.', english: 'I am tired.' },
    { spanish: 'Tú eres un buen estudiante.', english: 'You are a good student.' },
    { spanish: 'Es un día soleado.', english: 'It is a sunny day.' },
    { spanish: 'Nosotros estamos en casa.', english: 'We are at home.' }
];

// Datos para completar oraciones
const writingPrompts = [
    { prompt: 'I ______ happy.', answer: 'am' },
    { prompt: 'She ______ my sister.', answer: 'is' },
    { prompt: 'They ______ good friends.', answer: 'are' },
    { prompt: 'We ______ in the park.', answer: 'are' },
    { prompt: 'He ______ a doctor.', answer: 'is' },
    { prompt: 'You ______ a student.', answer: 'are' },
    { prompt: 'It ______ a nice day.', answer: 'is' },
    { prompt: 'My dog ______ in the garden.', answer: 'is' },
    { prompt: 'My parents ______ at home.', answer: 'are' },
    { prompt: 'I ______ from Colombia.', answer: 'am' }
];

// Oraciones para la práctica de pronunciación
const pronunciationSentences = [
    'I am a student.',
    'She is happy.',
    'They are my friends.',
    'He is a doctor.',
    'It is sunny outside.'
];

// Guía de pronunciación fonética y traducción
const pronunciationGuide = {
    'i': { phonetic: 'Ai', translation: 'Yo' },
    'am': { phonetic: 'am', translation: 'soy/estoy' },
    'a': { phonetic: 'a', translation: 'un/una' },
    'student': { phonetic: 'student', translation: 'estudiante' },
    'she': { phonetic: 'shi', translation: 'ella' },
    'is': { phonetic: 'is', translation: 'es/está' },
    'happy': { phonetic: 'japi', translation: 'feliz' },
    'they': { phonetic: 'dei', translation: 'ellos' },
    'are': { phonetic: 'ar', translation: 'son/están' },
    'my': { phonetic: 'mai', translation: 'mi' },
    'friends': { phonetic: 'frends', translation: 'amigos' },
    'he': { phonetic: 'hi', translation: 'él' },
    'doctor': { phonetic: 'doctor', translation: 'doctor' },
    'it': { phonetic: 'it', translation: 'eso' },
    'sunny': { phonetic: 'sani', translation: 'soleado' },
    'outside': { phonetic: 'autsaid', translation: 'afuera' },
};

// Datos para el quiz
const quizQuestions = [
    {
        question: 'Completa: "I ______ from Colombia."',
        options: ['am', 'is', 'are'],
        answer: 'am'
    },
    {
        question: 'Completa: "She ______ a teacher."',
        options: ['am', 'is', 'are'],
        answer: 'is'
    },
    {
        question: 'Completa: "We ______ happy."',
        options: ['am', 'is', 'are'],
        answer: 'are'
    },
    {
        question: '¿Cuál es la conjugación correcta para "They"?',
        options: ['am', 'is', 'are'],
        answer: 'are'
    },
    {
        question: '¿Qué significa "He is tall"?',
        options: ['Él es alto.', 'Ella es alta.', 'Ellos son altos.'],
        answer: 'Él es alto.'
    },
    {
        question: '¿Qué significa el verbo "to be"?',
        options: ['Ser o tener', 'Hacer o ir', 'Ser o estar'],
        answer: 'Ser o estar'
    },
    {
        question: 'Completa: "You ______ my friend."',
        options: ['am', 'is', 'are'],
        answer: 'are'
    },
    {
        question: 'Completa: "It ______ a sunny day."',
        options: ['am', 'is', 'are'],
        answer: 'is'
    },
    {
        question: '¿Cuál es la conjugación para "Yo soy"?',
        options: ['You are', 'I am', 'She is'],
        answer: 'I am'
    },
    {
        question: 'Completa: "My mom ______ at work."',
        options: ['am', 'is', 'are'],
        answer: 'is'
    },
];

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

// Lógica para el ejercicio de Arrastra y Suelta
function createConjugations() {
    const conjugations = ['am', 'is', 'is', 'is', 'are', 'are', 'are'];
    shuffle(conjugations);
    conjugationsList.innerHTML = '';
    conjugations.forEach(conj => {
        const wordElement = document.createElement('div');
        wordElement.textContent = conj;
        wordElement.classList.add('draggable-word');
        wordElement.setAttribute('draggable', true);
        conjugationsList.appendChild(wordElement);
    });
}

let draggedItemConjugation = null;

function handleDragStartConjugation(e) {
    draggedItemConjugation = e.target;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.target.textContent);
}

function handleDragOverConjugation(e) {
    e.preventDefault();
}

function handleDropConjugation(e) {
    e.preventDefault();
    if (e.target.classList.contains('drop-target') && e.target.textContent === '') {
        const conjugation = e.dataTransfer.getData('text/plain');
        e.target.textContent = conjugation;
        draggedItemConjugation.style.display = 'none';
        e.target.classList.remove('empty');
    }
}

function checkConjugation() {
    let allCorrect = true;
    dropTargets.forEach(target => {
        const correctConjugation = target.getAttribute('data-answer');
        if (target.textContent.trim() === correctConjugation) {
            target.style.backgroundColor = '#d4edda';
        } else {
            target.style.backgroundColor = '#f8d7da';
            allCorrect = false;
        }
    });

    if (allCorrect) {
        tobeDragDropFeedback.textContent = '¡Felicidades! 🎉 Todas las conjugaciones son correctas.';
        tobeDragDropFeedback.style.color = '#28a745';
    } else {
        tobeDragDropFeedback.textContent = 'Hay algunos errores. ¡Inténtalo de nuevo! 😥';
        tobeDragDropFeedback.style.color = '#dc3545';
    }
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
    tobeWritingPrompt.textContent = currentPrompt.prompt;
    tobeWritingInput.value = '';
    tobeWritingInput.disabled = false;
    tobeWritingFeedback.textContent = '';
    tobeCheckButton.style.display = 'inline-block';
    tobeNextWritingButton.style.display = 'none';
}

function checkWritingAnswer() {
    const userAnswer = tobeWritingInput.value.trim().toLowerCase();
    const correctAnswer = writingPrompts[currentWritingIndex].answer.toLowerCase();
    if (userAnswer === correctAnswer) {
        tobeWritingFeedback.textContent = '¡Correcto! 🎉';
        tobeWritingFeedback.style.color = '#28a745';
        tobeWritingInput.disabled = true;
        tobeCheckButton.style.display = 'none';
        tobeNextWritingButton.style.display = 'block';
    } else {
        tobeWritingFeedback.textContent = `Incorrecto. La respuesta es: "${correctAnswer}" 😥`;
        tobeWritingFeedback.style.color = '#dc3545';
    }
}

tobeCheckButton.addEventListener('click', checkWritingAnswer);
tobeNextWritingButton.addEventListener('click', () => {
    currentWritingIndex++;
    if (currentWritingIndex < writingPrompts.length) {
        showWritingPrompt();
    } else {
        tobeWritingFeedback.textContent = '¡Has completado la práctica de escritura!';
        tobeWritingFeedback.style.color = '#007bff';
        tobeWritingInput.style.display = 'none';
        tobeCheckButton.style.display = 'none';
        tobeNextWritingButton.style.display = 'none';
        tobeWritingPrompt.textContent = '';
    }
});

// Lógica de Pronunciación
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    tobeRecordButton.addEventListener('click', () => {
        tobePronunciationFeedback.textContent = 'Escuchando... di la frase ahora.';
        tobeRecordButton.disabled = true;
        tobeRecordButton.textContent = 'Grabando...';
        recognition.start();
    });
    recognition.addEventListener('result', (event) => {
        const transcript = event.results[0][0].transcript;
        checkPronunciation(transcript);
    });
    recognition.addEventListener('end', () => {
        tobeRecordButton.disabled = false;
        tobeRecordButton.textContent = 'Grabar';
    });
    recognition.addEventListener('error', (event) => {
        tobePronunciationFeedback.textContent = `Error: ${event.error}. Asegúrate de que el navegador tenga permiso para usar el micrófono.`;
        tobeRecordButton.disabled = false;
        tobeRecordButton.textContent = 'Grabar';
    });
} else {
    tobePronunciationFeedback.textContent = 'Tu navegador no soporta el reconocimiento de voz. Te recomendamos usar Chrome o Firefox.';
}

function checkPronunciation(spokenText) {
    const cleanedSpokenText = spokenText.toLowerCase().trim();
    const cleanedOriginalText = pronunciationSentences[currentSentenceIndex].toLowerCase().trim();
    const score = calculateAccuracy(cleanedSpokenText, cleanedOriginalText);
    if (score >= 80) {
        tobePronunciationFeedback.textContent = '¡Excelente! Lo pronunciaste a la perfección. 🎉';
        tobePronunciationFeedback.style.color = '#28a745';
        tobeNextSentenceButton.style.display = 'inline-block';
    } else {
        let feedbackHtml = `Lo intentaste bien, pero la frase era: "${pronunciationSentences[currentSentenceIndex]}".`;
        tobePronunciationFeedback.innerHTML = feedbackHtml;
        tobePronunciationFeedback.style.color = '#dc3545';
        tobeNextSentenceButton.style.display = 'none';
    }
}

function calculateAccuracy(spoken, original) {
    const wordsSpoken = spoken.split(' ');
    const wordsOriginal = original.split(' ');
    let correctWords = 0;
    wordsOriginal.forEach((word, index) => {
        const cleanWord = word.replace(/[.,!?]/g, '');
        if (wordsSpoken[index] && wordsSpoken[index].toLowerCase() === cleanWord.toLowerCase()) {
            correctWords++;
        }
    });
    return Math.round((correctWords / wordsOriginal.length) * 100);
}

function setSentence(index) {
    currentPronunciationSentence = pronunciationSentences[index];
    tobeSentenceToRead.innerHTML = `<span class="sentence-index">${index + 1} de ${pronunciationSentences.length}.</span> ${currentPronunciationSentence}`;
    tobePronunciationFeedback.textContent = '';
    tobeNextSentenceButton.style.display = 'none';
}

tobeNextSentenceButton.addEventListener('click', () => {
    currentSentenceIndex++;
    if (currentSentenceIndex < pronunciationSentences.length) {
        setSentence(currentSentenceIndex);
    } else {
        tobeSentenceToRead.innerHTML = '¡Has completado todas las oraciones! 🎉';
        tobePronunciationFeedback.textContent = 'Puedes reiniciar la página para practicar de nuevo.';
        tobeRecordButton.style.display = 'none';
        tobeNextSentenceButton.style.display = 'none';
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
    tobeQuestionText.textContent = currentQuestion.question;
    tobeOptionsContainer.innerHTML = '';
    tobeFeedback.textContent = '';
    tobeNextBtn.style.display = 'none';
    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkQuizAnswer(option, currentQuestion.answer));
        tobeOptionsContainer.appendChild(button);
    });
}

function checkQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#tobe-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        tobeFeedback.textContent = '¡Correcto! 🎉';
        tobeFeedback.style.color = '#28a745';
        quizScore++;
    } else {
        tobeFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        tobeFeedback.style.color = '#dc3545';
    }
    tobeNextBtn.style.display = 'block';
}

tobeNextBtn.addEventListener('click', () => {
    currentQuizIndex++;
    if (currentQuizIndex < quizQuestions.length) {
        showQuizQuestion();
    } else {
        tobeQuestionText.textContent = `¡Quiz completado! Tu puntuación es ${quizScore}/${quizQuestions.length}`;
        tobeOptionsContainer.innerHTML = '';
        tobeFeedback.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        tobeNextBtn.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startQuiz);
        tobeOptionsContainer.appendChild(restartBtn);
        quizScore = 0;
    }
});

document.addEventListener('DOMContentLoaded', () => {
    createConjugations();
    createFlashcards(tobeWords, 'tobe-flashcards-grid');
    createFlashcards(tobeSentences, 'tobe-sentence-flashcards-grid');
    startWritingPractice();
    setSentence(currentSentenceIndex);
    startQuiz();
});