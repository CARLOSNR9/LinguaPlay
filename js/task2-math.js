const mathWordsList = document.getElementById('math-words-list');
const operationZones = document.querySelectorAll('.operation-zone');
const checkMathBtn = document.getElementById('check-math-btn');
const mathFeedback = document.getElementById('math-feedback');
const mathWordFlashcardsGrid = document.getElementById('math-word-flashcards-grid');
const mathSentenceFlashcardsGrid = document.getElementById('math-sentence-flashcards-grid');
const mathWritingPrompt = document.getElementById('math-writing-prompt');
const mathWritingInput = document.getElementById('math-writing-input');
const mathCheckButton = document.getElementById('math-check-button');
const mathNextWritingButton = document.getElementById('math-next-writing-button');
const mathWritingFeedback = document.getElementById('math-writing-feedback');
const mathSentenceToRead = document.getElementById('math-sentence-to-read');
const mathRecordButton = document.getElementById('math-record-button');
const mathPronunciationFeedback = document.getElementById('math-pronunciation-feedback');
const mathNextSentenceButton = document.getElementById('math-next-sentence-button');
const mathQuestionText = document.getElementById('math-question-text');
const mathOptionsContainer = document.getElementById('math-options-container');
const mathFeedbackQuiz = document.getElementById('math-feedback-quiz');
const mathNextBtn = document.getElementById('math-next-btn');

const mathWords = [
    { word: 'Plus', spanish: 'Más' },
    { word: 'Minus', spanish: 'Menos' },
    { word: 'Times', spanish: 'Por' },
    { word: 'Divided by', spanish: 'Dividido por' }
];

const flashcardWords = [
    { spanish: 'Suma', english: 'Addition' },
    { spanish: 'Resta', english: 'Subtraction' },
    { spanish: 'Multiplicación', english: 'Multiplication' },
    { spanish: 'División', english: 'Division' },
    { spanish: 'Igual a', english: 'Equals' },
    { spanish: 'Número', english: 'Number' },
    { spanish: 'Problema', english: 'Problem' },
    { spanish: 'Ecuación', english: 'Equation' },
    { spanish: 'Solución', english: 'Solution' },
    { spanish: 'Respuesta', english: 'Answer' }
];

const flashcardSentences = [
    { spanish: 'Dos más dos es igual a cuatro.', english: 'Two plus two equals four.' },
    { spanish: 'Diez menos cinco es igual a cinco.', english: 'Ten minus five equals five.' },
    { spanish: 'Tres por tres es igual a nueve.', english: 'Three times three equals nine.' },
    { spanish: 'Veinte dividido por cuatro es igual a cinco.', english: 'Twenty divided by four equals five.' },
    { spanish: 'Este es un problema de matemáticas.', english: 'This is a math problem.' },
    { spanish: 'La respuesta a la ecuación es siete.', english: 'The answer to the equation is seven.' }
];

const writingPrompts = [
    { prompt: 'The answer to the sum is ten.', answer: 'sum' },
    { prompt: 'What is the ______ of five and three?', answer: 'sum' },
    { prompt: 'The ______ of eight and two is six.', answer: 'difference' },
    { prompt: 'The ______ of four and four is sixteen.', answer: 'product' },
    { prompt: 'The ______ of ten and two is five.', answer: 'quotient' },
    { prompt: 'Five plus four ______ nine.', answer: 'equals' },
    { prompt: 'Nine ______ three is six.', answer: 'minus' },
    { prompt: 'Six ______ two is twelve.', answer: 'times' },
    { prompt: 'Twelve ______ six is two.', answer: 'divided by' },
    { prompt: 'The ______ to the problem is correct.', answer: 'answer' }
];

const pronunciationSentences = [
    'Two plus three equals five.',
    'Ten minus four equals six.',
    'Five times five equals twenty-five.',
    'Eight divided by two equals four.',
    'This is a math problem.'
];

const pronunciationGuide = {
    'two': { phonetic: 'tu', translation: 'dos' },
    'plus': { phonetic: 'plas', translation: 'más' },
    'three': { phonetic: 'zri', translation: 'tres' },
    'equals': { phonetic: 'ícuols', translation: 'es igual a' },
    'five': { phonetic: 'faiv', translation: 'cinco' },
    'ten': { phonetic: 'ten', translation: 'diez' },
    'minus': { phonetic: 'mainos', translation: 'menos' },
    'four': { phonetic: 'for', translation: 'cuatro' },
    'six': { phonetic: 'siks', translation: 'seis' },
    'times': { phonetic: 'taims', translation: 'por' },
    'twenty-five': { phonetic: 'tuenty-faiv', translation: 'veinticinco' },
    'eight': { phonetic: 'eit', translation: 'ocho' },
    'divided': { phonetic: 'dovaided', translation: 'dividido' },
    'by': { phonetic: 'bai', translation: 'por' },
    'is': { phonetic: 'is', translation: 'es' },
    'a': { phonetic: 'e', translation: 'un' },
    'math': { phonetic: 'maz', translation: 'matemáticas' },
    'problem': { phonetic: 'próblem', translation: 'problema' },
};

const quizQuestions = [
    {
        question: '¿Qué palabra se usa para la suma?',
        options: ['Minus', 'Times', 'Plus', 'Divided by'],
        answer: 'Plus'
    },
    {
        question: '¿Qué significa "Subtraction"?',
        options: ['Suma', 'Resta', 'Multiplicación', 'División'],
        answer: 'Resta'
    },
    {
        question: '¿Qué es un "Equation"?',
        options: ['Un número', 'Una pregunta', 'Una operación', 'Una ecuación'],
        answer: 'Una ecuación'
    },
    {
        question: 'Si 4 x 5 = 20, ¿qué palabra se usa para la "x"?',
        options: ['Plus', 'Times', 'Minus', 'Equals'],
        answer: 'Times'
    },
    {
        question: '¿Qué significa "Equals"?',
        options: ['Suma', 'Resta', 'Por', 'Igual a'],
        answer: 'Igual a'
    },
    {
        question: '¿Qué operación es "Ten minus three equals seven"?',
        options: ['Suma', 'Resta', 'Multiplicación', 'División'],
        answer: 'Resta'
    },
    {
        question: '¿Qué palabra se usa para la división?',
        options: ['Divided by', 'Times', 'Minus', 'Plus'],
        answer: 'Divided by'
    },
    {
        question: '¿Cuál es la "sum" de 5 y 5?',
        options: ['10', '25', '0', '1'],
        answer: '10'
    },
    {
        question: '¿Cuál es la "difference" de 10 y 2?',
        options: ['12', '8', '20', '5'],
        answer: '8'
    },
    {
        question: '¿Cuál es el "product" de 3 y 4?',
        options: ['7', '1', '12', '8'],
        answer: '12'
    }
];

let draggedItem = null;
let currentWritingIndex = 0;
let currentSentenceIndex = 0;
let currentQuizIndex = 0;
let quizScore = 0;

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
    mathWritingPrompt.textContent = currentPrompt.prompt;
    mathWritingInput.value = '';
    mathWritingInput.disabled = false;
    mathWritingFeedback.textContent = '';
    mathCheckButton.style.display = 'inline-block';
    mathNextWritingButton.style.display = 'none';
}

function checkWritingAnswer() {
    const userAnswer = mathWritingInput.value.trim().toLowerCase();
    const correctAnswer = writingPrompts[currentWritingIndex].answer.toLowerCase();
    if (userAnswer === correctAnswer) {
        mathWritingFeedback.textContent = '¡Correcto! 🎉';
        mathWritingFeedback.style.color = '#28a745';
        mathWritingInput.disabled = true;
        mathCheckButton.style.display = 'none';
        mathNextWritingButton.style.display = 'block';
    } else {
        mathWritingFeedback.textContent = `Incorrecto. La respuesta es: "${correctAnswer}" 😥`;
        mathWritingFeedback.style.color = '#dc3545';
    }
}

mathCheckButton.addEventListener('click', checkWritingAnswer);
mathNextWritingButton.addEventListener('click', () => {
    currentWritingIndex++;
    if (currentWritingIndex < writingPrompts.length) {
        showWritingPrompt();
    } else {
        mathWritingFeedback.textContent = '¡Has completado la práctica de escritura!';
        mathWritingFeedback.style.color = '#007bff';
        mathWritingInput.style.display = 'none';
        mathCheckButton.style.display = 'none';
        mathNextWritingButton.style.display = 'none';
        mathWritingPrompt.textContent = '';
    }
});

// Lógica de Pronunciación
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    mathRecordButton.addEventListener('click', () => {
        mathPronunciationFeedback.textContent = 'Escuchando... di la frase ahora.';
        mathRecordButton.disabled = true;
        mathRecordButton.textContent = 'Grabando...';
        recognition.start();
    });
    recognition.addEventListener('result', (event) => {
        const transcript = event.results[0][0].transcript;
        checkPronunciation(transcript);
    });
    recognition.addEventListener('end', () => {
        mathRecordButton.disabled = false;
        mathRecordButton.textContent = 'Grabar';
    });
    recognition.addEventListener('error', (event) => {
        mathPronunciationFeedback.textContent = `Error: ${event.error}. Asegúrate de que el navegador tenga permiso para usar el micrófono.`;
        mathRecordButton.disabled = false;
        mathRecordButton.textContent = 'Grabar';
    });
} else {
    mathPronunciationFeedback.textContent = 'Tu navegador no soporta el reconocimiento de voz. Te recomendamos usar Chrome o Firefox.';
}

function checkPronunciation(spokenText) {
    const cleanedSpokenText = spokenText.toLowerCase().trim();
    const cleanedOriginalText = pronunciationSentences[currentSentenceIndex].toLowerCase().trim();
    const score = calculateAccuracy(cleanedSpokenText, cleanedOriginalText);
    if (score >= 80) {
        mathPronunciationFeedback.textContent = '¡Excelente! Lo pronunciaste a la perfección. 🎉';
        mathPronunciationFeedback.style.color = '#28a745';
        mathNextSentenceButton.style.display = 'inline-block';
    } else {
        let feedbackHtml = `Lo intentaste bien, pero la frase era: "${pronunciationSentences[currentSentenceIndex]}".`;
        feedbackHtml += getDetailedFeedback(cleanedSpokenText, cleanedOriginalText);
        feedbackHtml += `<br>Tu precisión fue del ${score}%. ¡Inténtalo de nuevo!`;
        mathPronunciationFeedback.innerHTML = feedbackHtml;
        mathPronunciationFeedback.style.color = '#dc3545';
        mathNextSentenceButton.style.display = 'none';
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
    mathSentenceToRead.innerHTML = `<span class="sentence-index">${index + 1} de ${pronunciationSentences.length}.</span> ${pronunciationSentences[index]}`;
    mathPronunciationFeedback.textContent = '';
    mathNextSentenceButton.style.display = 'none';
}

mathNextSentenceButton.addEventListener('click', () => {
    currentSentenceIndex++;
    if (currentSentenceIndex < pronunciationSentences.length) {
        setSentence(currentSentenceIndex);
    } else {
        mathSentenceToRead.innerHTML = '¡Has completado todas las oraciones! 🎉';
        mathPronunciationFeedback.textContent = 'Puedes reiniciar la página para practicar de nuevo.';
        mathRecordButton.style.display = 'none';
        mathNextSentenceButton.style.display = 'none';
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
    mathQuestionText.textContent = currentQuestion.question;
    mathOptionsContainer.innerHTML = '';
    mathFeedbackQuiz.textContent = '';
    mathNextBtn.style.display = 'none';
    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkQuizAnswer(option, currentQuestion.answer));
        mathOptionsContainer.appendChild(button);
    });
}

function checkQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#math-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        mathFeedbackQuiz.textContent = '¡Correcto! 🎉';
        mathFeedbackQuiz.style.color = '#28a745';
        quizScore++;
    } else {
        mathFeedbackQuiz.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        mathFeedbackQuiz.style.color = '#dc3545';
    }
    mathNextBtn.style.display = 'block';
}

mathNextBtn.addEventListener('click', () => {
    currentQuizIndex++;
    if (currentQuizIndex < quizQuestions.length) {
        showQuizQuestion();
    } else {
        mathQuestionText.textContent = `¡Quiz completado! Tu puntuación es ${quizScore}/${quizQuestions.length}`;
        mathOptionsContainer.innerHTML = '';
        mathFeedbackQuiz.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        mathNextBtn.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startQuiz);
        mathOptionsContainer.appendChild(restartBtn);
        quizScore = 0;
    }
});


// Lógica del ejercicio de arrastrar y soltar (sección original)
function createDraggableWords() {
    shuffle(mathWords);
    mathWordsList.innerHTML = '';
    
    mathWords.forEach(item => {
        const wordElement = document.createElement('div');
        wordElement.textContent = item.word;
        wordElement.classList.add('draggable-word');
        wordElement.setAttribute('draggable', true);
        mathWordsList.appendChild(wordElement);
    });
}

function handleDragStart(e) {
    draggedItem = e.target;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.target.textContent);
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
    e.preventDefault();
    if (e.target.classList.contains('operation-zone') && e.target.textContent.length <= 1) {
        const word = e.dataTransfer.getData('text/plain');
        e.target.textContent = word;
        draggedItem.style.display = 'none';
        e.target.classList.remove('empty');
    }
}

function checkMath() {
    let allCorrect = true;
    operationZones.forEach(zone => {
        const correctWord = zone.getAttribute('data-label');
        if (zone.textContent.trim() === correctWord) {
            zone.classList.add('correct');
        } else {
            zone.classList.add('incorrect');
            allCorrect = false;
        }
    });

    if (allCorrect) {
        mathFeedback.textContent = '¡Felicidades! 🎉 Has asociado todas las operaciones correctamente.';
        mathFeedback.style.color = '#28a745';
    } else {
        mathFeedback.textContent = 'Hay algunas palabras en el lugar incorrecto. ¡Inténtalo de nuevo! 😥';
        mathFeedback.style.color = '#dc3545';
    }
}

operationZones.forEach(zone => {
    zone.addEventListener('dragover', handleDragOver);
    zone.addEventListener('drop', handleDrop);
    zone.classList.add('empty');
});

mathWordsList.addEventListener('dragstart', handleDragStart);
checkMathBtn.addEventListener('click', checkMath);

document.addEventListener('DOMContentLoaded', () => {
    createDraggableWords();
    createFlashcards(flashcardWords, 'math-word-flashcards-grid');
    createFlashcards(flashcardSentences, 'math-sentence-flashcards-grid');
    startWritingPractice();
    setSentence(currentSentenceIndex);
    startQuiz();
});