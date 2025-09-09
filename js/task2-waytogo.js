const task2SaludosFlashcardsGrid = document.getElementById('task2-saludos-flashcards-grid');
const writingPracticeBox = document.getElementById('writing-practice-box');
const writingPrompt = document.getElementById('writing-prompt');
const writingInput = document.getElementById('writing-input');
const checkButton = document.getElementById('check-button');
const nextWritingButton = document.getElementById('next-writing-button');
const writingFeedback = document.getElementById('writing-feedback');
const saludosQuizBox = document.getElementById('saludos-quiz-box');
const saludosQuestionText = document.getElementById('saludos-question-text');
const saludosOptionsContainer = document.getElementById('saludos-options-container');
const saludosFeedback = document.getElementById('saludos-feedback');
const saludosNextBtn = document.getElementById('saludos-next-btn');
const pronunciationBox = document.getElementById('pronunciation-box');
const sentenceToRead = document.getElementById('sentence-to-read');
const recordButton = document.getElementById('record-button');
const pronunciationFeedback = document.getElementById('pronunciation-feedback');
const nextSentenceButton = document.getElementById('next-sentence-button');

const saludoPhrases = [
    { spanish: 'Hola, soy Yeisi.', english: 'Hello, I\'m Yeisi.' },
    { spanish: 'Tengo 23 años.', english: 'I\'m 23 years old.' },
    { spanish: '¿Cuál es tu nombre?', english: 'What\'s your name?' },
    { spanish: '¿Cómo se deletrea eso?', english: 'How do you spell that?' },
    { spanish: '¿Cuántos años tienes?', english: 'How old are you?' },
];

const writingPrompts = [
    { prompt: 'Hello, I\'m Yeisi. (Traduce al español)', answer: 'Hola, soy yeisi.' },
    { prompt: 'I\'m 23 _____ old.', answer: 'years' },
    { prompt: 'What\'s your _____?', answer: 'name' },
    { prompt: '¿Cuántos años tienes? (Traduce al inglés)', answer: 'how old are you?' },
];

const quizQuestions = [
    {
        question: '¿Qué significa "How old are you?"',
        options: ['¿Cuál es tu nombre?', '¿Cómo te sientes?', '¿Cuántos años tienes?', '¿Dónde vives?'],
        answer: '¿Cuántos años tienes?'
    },
    {
        question: 'La traducción de "I\'m 23 years old" es:',
        options: ['Soy 23 años.', 'Tengo 23 años.', 'Tú tienes 23 años.', 'Mi edad es 23.'],
        answer: 'Tengo 23 años.'
    },
    {
        question: '¿Qué pregunta se usa para saber el nombre de alguien?',
        options: ['How are you?', 'What\'s your name?', 'How old are you?', 'What do you do?'],
        answer: 'What\'s your name?'
    },
];

const pronunciationSentences = [
    'Hello, I\'m Yeisi.',
    'I\'m 23 years old.',
    'What\'s your name?',
    'How old are you?',
    'How do you spell that?'
];

const pronunciationGuide = {
    'hello,': { phonetic: 'jelo', translation: 'hola,' },
    'i\'m': { phonetic: 'aim', translation: 'soy/tengo' },
    'yeisi.': { phonetic: 'yeisi', translation: 'yeisi.' },
    '23': { phonetic: 'twentytri', translation: '23' },
    'years': { phonetic: 'yiars', translation: 'años' },
    'old.': { phonetic: 'old', translation: 'viejo.' },
    'what\'s': { phonetic: 'wats', translation: 'cuál es' },
    'your': { phonetic: 'yor', translation: 'tu' },
    'name?': { phonetic: 'neim', translation: 'nombre?' },
    'how': { phonetic: 'jao', translation: 'cómo' },
    'do': { phonetic: 'du', translation: 'haces' },
    'you': { phonetic: 'yu', translation: 'tú' },
    'spell': { phonetic: 'spel', translation: 'deletrear' },
    'that?': { phonetic: 'dhat', translation: 'eso?' }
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

// Lógica de Flashcards
function createFlashcards() {
    saludoPhrases.forEach(phrase => {
        const cardContainer = document.createElement('div');
        cardContainer.classList.add('flashcard-container');
        const card = document.createElement('div');
        card.classList.add('flashcard');
        const cardFront = document.createElement('div');
        cardFront.classList.add('flashcard-front');
        cardFront.innerHTML = `<h3>${phrase.spanish}</h3>`;
        const cardBack = document.createElement('div');
        cardBack.classList.add('flashcard-back');
        cardBack.innerHTML = `<h3>${phrase.english}</h3>`;
        card.appendChild(cardFront);
        card.appendChild(cardBack);
        cardContainer.addEventListener('mouseenter', () => {
            card.classList.add('flipped');
            speak(phrase.english);
        });
        cardContainer.addEventListener('mouseleave', () => {
            card.classList.remove('flipped');
            window.speechSynthesis.cancel();
        });
        cardContainer.appendChild(card);
        task2SaludosFlashcardsGrid.appendChild(cardContainer);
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

// Lógica del Quiz
function startQuiz() {
    shuffle(quizQuestions);
    currentQuizIndex = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    const currentQuestion = quizQuestions[currentQuizIndex];
    saludosQuestionText.textContent = currentQuestion.question;
    saludosOptionsContainer.innerHTML = '';
    saludosFeedback.textContent = '';
    saludosNextBtn.style.display = 'none';
    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkQuizAnswer(option, currentQuestion.answer));
        saludosOptionsContainer.appendChild(button);
    });
}

function checkQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#saludos-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        saludosFeedback.textContent = '¡Correcto! 🎉';
        saludosFeedback.style.color = '#28a745';
        quizScore++;
    } else {
        saludosFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        saludosFeedback.style.color = '#dc3545';
    }
    saludosNextBtn.style.display = 'block';
}

saludosNextBtn.addEventListener('click', () => {
    currentQuizIndex++;
    if (currentQuizIndex < quizQuestions.length) {
        showQuizQuestion();
    } else {
        saludosQuestionText.textContent = `¡Quiz completado! Tu puntuación es ${quizScore}/${quizQuestions.length}`;
        saludosOptionsContainer.innerHTML = '';
        saludosFeedback.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        saludosNextBtn.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startQuiz);
        saludosOptionsContainer.appendChild(restartBtn);
        quizScore = 0;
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
    const cleanedSpokenText = spokenText.toLowerCase().trim().replace(/[.,!?]/g, '');
    const cleanedOriginalText = currentPronunciationSentence.toLowerCase().trim().replace(/[.,!?]/g, '');
    const score = calculateAccuracy(cleanedSpokenText, cleanedOriginalText);
    
    if (score >= 80) {
        pronunciationFeedback.textContent = '¡Excelente! Lo pronunciaste a la perfección. 🎉';
        pronunciationFeedback.style.color = '#28a745';
        nextSentenceButton.style.display = 'inline-block';
    } else {
        let feedbackHtml = `Lo intentaste bien, pero la frase era: "${currentPronunciationSentence}".`;
        const fullTranslation = saludoPhrases.find(s => s.english.toLowerCase().replace(/[.,!?]/g, '') === cleanedOriginalText)?.spanish || 'Traducción no disponible';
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

// Evento para el botón de siguiente oración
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

document.addEventListener('DOMContentLoaded', () => {
    createFlashcards();
    startWritingPractice();
    startQuiz();
    setSentence(currentSentenceIndex);
});