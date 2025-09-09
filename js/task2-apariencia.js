const task2AparienciaFlashcardsGrid = document.getElementById('task2-apariencia-flashcards-grid');
const task2AparienciaSentencesGrid = document.getElementById('task2-apariencia-sentences-grid');
const writingPracticeBox = document.getElementById('writing-practice-box');
const writingPrompt = document.getElementById('writing-prompt');
const writingInput = document.getElementById('writing-input');
const checkButton = document.getElementById('check-button');
const nextWritingButton = document.getElementById('next-writing-button');
const writingFeedback = document.getElementById('writing-feedback');
const aparienciaQuizBox = document.getElementById('apariencia-quiz-box');
const aparienciaQuestionText = document.getElementById('apariencia-question-text');
const aparienciaOptionsContainer = document.getElementById('apariencia-options-container');
const aparienciaFeedback = document.getElementById('apariencia-feedback');
const aparienciaNextBtn = document.getElementById('apariencia-next-btn');
const pronunciationBox = document.getElementById('pronunciation-box');
const sentenceToRead = document.getElementById('sentence-to-read');
const recordButton = document.getElementById('record-button');
const pronunciationFeedback = document.getElementById('pronunciation-feedback');
const nextSentenceButton = document.getElementById('next-sentence-button');

const descriptionWords = [
    { spanish: 'Alto/a', english: 'Tall' },
    { spanish: 'Estatura media', english: 'Medium height' },
    { spanish: 'Bajo/a', english: 'Short' },
    { spanish: 'Promedio', english: 'Average' },
];

const sentences = [
    { spanish: 'Ella es muy alta para su edad.', english: 'She is very tall for her age.' },
    { spanish: 'Mi amigo es un hombre alto.', english: 'My friend is a tall man.' },
    { spanish: 'Él es de estatura media.', english: 'He is of medium height.' },
    { spanish: 'Mi hermano no es alto ni bajo, tiene una altura media.', english: 'My brother is not tall or short, he is of medium height.' },
    { spanish: 'El cabello corto le queda muy bien.', english: 'Short hair really suits her.' },
    { spanish: 'Soy más bajo que mi padre.', english: 'I am shorter than my father.' },
    { spanish: 'Mis calificaciones son promedio.', english: 'My grades are average.' },
    { spanish: 'Ellos son de estatura promedio.', english: 'They are of average height.' },
    { spanish: 'Soy una persona alta.', english: 'I am a tall person.' },
    { spanish: 'Ella es de estatura media.', english: 'She is of medium height.' }
];

const writingPrompts = [
    { prompt: 'My friend is a very _____ person.', answer: 'tall' },
    { prompt: 'He is not tall or short, he is of _____ height.', answer: 'medium' },
    { prompt: 'The basketball player is very _____ .', answer: 'tall' },
    { prompt: 'She is a _____ girl, her height is not big.', answer: 'short' },
];

const quizQuestions = [
    {
        question: '¿Qué palabra significa "alto/a"?',
        options: ['Short', 'Average', 'Tall', 'Medium'],
        answer: 'Tall'
    },
    {
        question: 'Si una persona no es ni alta ni baja, su estatura es...',
        options: ['Short', 'Medium height', 'Average', 'Tall'],
        answer: 'Average'
    },
    {
        question: '¿Qué palabra se usa para describir a alguien de baja estatura?',
        options: ['Tallish', 'Shortish', 'Medium', 'Average'],
        answer: 'Shortish'
    },
];

const pronunciationSentences = [
    'I am a tall person.',
    'She is of medium height.',
    'He is a short boy.',
    'My brother is of average height.',
    'Short hair really suits her.'
];

const pronunciationGuide = {
    'i': { phonetic: 'Ai', translation: 'Yo' },
    'am': { phonetic: 'am', translation: 'soy' },
    'a': { phonetic: 'a', translation: 'un/una' },
    'tall': { phonetic: 'tol', translation: 'alto/a' },
    'person': { phonetic: 'person', translation: 'persona' },
    'she': { phonetic: 'shi', translation: 'ella' },
    'is': { phonetic: 'is', translation: 'es' },
    'of': { phonetic: 'ov', translation: 'de' },
    'medium': { phonetic: 'miriam', translation: 'media' },
    'height': { phonetic: 'hait', translation: 'estatura' },
    'he': { phonetic: 'hi', translation: 'él' },
    'short': { phonetic: 'shor', translation: 'bajo/a' },
    'boy': { phonetic: 'boi', translation: 'niño' },
    'my': { phonetic: 'mai', translation: 'mi' },
    'brother': { phonetic: 'broder', translation: 'hermano' },
    'average': { phonetic: 'avarech', translation: 'promedio' },
    'for': { phonetic: 'for', translation: 'para' },
    'her': { phonetic: 'her', translation: 'su/de ella' },
    'age': { phonetic: 'eich', translation: 'edad' },
    'friend': { phonetic: 'frend', translation: 'amigo/a' },
    'man': { phonetic: 'man', translation: 'hombre' },
    'not': { phonetic: 'not', translation: 'no' },
    'or': { phonetic: 'or', translation: 'o' },
    'than': { phonetic: 'dhan', translation: 'que' },
    'father': { phonetic: 'fader', translation: 'padre' },
    'very': { phonetic: 'veri', translation: 'muy' },
    'with': { phonetic: 'wid', translation: 'con' },
    'and': { phonetic: 'and', translation: 'y' },
    'family': { phonetic: 'famili', translation: 'familia' },
    'are': { phonetic: 'ar', translation: 'son' },
    'grades': { phonetic: 'greids', translation: 'calificaciones' },
    'hair': { phonetic: 'her', translation: 'cabello' },
    'really': { phonetic: 'rili', translation: 'realmente' },
    'suits': { phonetic: 'suts', translation: 'queda bien' }
};

let currentWritingIndex = 0;
let currentQuizIndex = 0;
let quizScore = 0;
let currentPronunciationSentence = '';
let currentSentenceIndex = 0;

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
}

function createWordFlashcards() {
    descriptionWords.forEach(word => {
        const cardContainer = document.createElement('div');
        cardContainer.classList.add('flashcard-container');
        const card = document.createElement('div');
        card.classList.add('flashcard');
        const cardFront = document.createElement('div');
        cardFront.classList.add('flashcard-front');
        cardFront.innerHTML = `<h3>${word.spanish}</h3>`;
        const cardBack = document.createElement('div');
        cardBack.classList.add('flashcard-back');
        cardBack.innerHTML = `<h3>${word.english}</h3>`;
        card.appendChild(cardFront);
        card.appendChild(cardBack);
        cardContainer.addEventListener('mouseenter', () => {
            card.classList.add('flipped');
            speak(word.english);
        });
        cardContainer.addEventListener('mouseleave', () => {
            card.classList.remove('flipped');
            window.speechSynthesis.cancel();
        });
        cardContainer.appendChild(card);
        task2AparienciaFlashcardsGrid.appendChild(cardContainer);
    });
}

function createSentenceFlashcards() {
    sentences.forEach(sentence => {
        const cardContainer = document.createElement('div');
        cardContainer.classList.add('flashcard-container');
        const card = document.createElement('div');
        card.classList.add('flashcard');
        const cardFront = document.createElement('div');
        cardFront.classList.add('flashcard-front');
        cardFront.innerHTML = `<h3>${sentence.spanish}</h3>`;
        const cardBack = document.createElement('div');
        cardBack.classList.add('flashcard-back');
        cardBack.innerHTML = `<h3>${sentence.english}</h3>`;
        card.appendChild(cardFront);
        card.appendChild(cardBack);
        cardContainer.addEventListener('mouseenter', () => {
            card.classList.add('flipped');
            speak(sentence.english);
        });
        cardContainer.addEventListener('mouseleave', () => {
            card.classList.remove('flipped');
            window.speechSynthesis.cancel();
        });
        cardContainer.appendChild(card);
        task2AparienciaSentencesGrid.appendChild(cardContainer);
    });
}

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

function startQuiz() {
    shuffle(quizQuestions);
    currentQuizIndex = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    const currentQuestion = quizQuestions[currentQuizIndex];
    aparienciaQuestionText.textContent = currentQuestion.question;
    aparienciaOptionsContainer.innerHTML = '';
    aparienciaFeedback.textContent = '';
    aparienciaNextBtn.style.display = 'none';

    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkQuizAnswer(option, currentQuestion.answer));
        aparienciaOptionsContainer.appendChild(button);
    });
}

function checkQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#apariencia-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        aparienciaFeedback.textContent = '¡Correcto! 🎉';
        aparienciaFeedback.style.color = '#28a745';
        quizScore++;
    } else {
        aparienciaFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        aparienciaFeedback.style.color = '#dc3545';
    }
    aparienciaNextBtn.style.display = 'block';
}

aparienciaNextBtn.addEventListener('click', () => {
    currentQuizIndex++;
    if (currentQuizIndex < quizQuestions.length) {
        showQuizQuestion();
    } else {
        aparienciaQuestionText.textContent = `¡Quiz completado! Tu puntuación es ${quizScore}/${quizQuestions.length}`;
        aparienciaOptionsContainer.innerHTML = '';
        aparienciaFeedback.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        aparienciaNextBtn.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startQuiz);
        aparienciaOptionsContainer.appendChild(restartBtn);
        quizScore = 0;
    }
});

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
        const fullTranslation = sentences.find(s => s.english.toLowerCase() === cleanedOriginalText)?.spanish || 'Traducción no disponible';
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
        const cleanWord = word.replace(/[.,]/g, '');
        if (!wordsSpoken[index] || wordsSpoken[index].toLowerCase() !== cleanWord.toLowerCase()) {
            const pronunciation = pronunciationGuide[cleanWord]?.phonetic || 'no disponible';
            const translation = pronunciationGuide[cleanWord]?.translation || 'no disponible';
            feedbackHtml += `<p>• ${cleanWord} (se pronuncia: <i>${pronunciation}</i> | significado: ${translation}) <button onclick="speak('${cleanWord}')" class="audio-small-button">🔊</button></p>`;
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
        sentenceToRead.textContent = '¡Has completado todas las oraciones! 🎉';
        pronunciationFeedback.textContent = 'Puedes reiniciar la página para practicar de nuevo.';
        recordButton.style.display = 'none';
        nextSentenceButton.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    createWordFlashcards();
    createSentenceFlashcards();
    startWritingPractice();
    startQuiz();
    setSentence(currentSentenceIndex);
});