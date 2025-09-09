const taskFlashcardsGrid = document.getElementById('task-flashcards-grid');
const playPresentationBtn = document.getElementById('play-presentation-btn');
const taskQuizBox = document.getElementById('task-quiz-box');
const taskQuestionText = document.getElementById('task-question-text');
const taskOptionsContainer = document.getElementById('task-options-container');
const taskFeedbackElement = document.getElementById('task-feedback');
const taskNextQuestionBtn = document.getElementById('task-next-question-btn');
const taskScoreBox = document.getElementById('task-score-box');
const taskFinalScoreElement = document.getElementById('task-final-score');
const taskRestartQuizBtn = document.getElementById('task-restart-quiz-btn');
const scoreHistoryList = document.getElementById('score-history-list');

// El texto completo de la presentación
const presentationText = "Hello, my name is Yeisi Yurleidy Diaz Andrade. I am twenty-three years old. I am a student at UNAD. I am from Colombia, and I live in the municipality of Linares, Nariño.";

// La lista de palabras de la Tarea 1, extraída del PDF
const words = [
    { spanish: 'Teléfono', english: 'Phone' },
    { spanish: 'Ventana', english: 'Window' },
    { spanish: 'Computadora', english: 'Computer' },
    { spanish: 'Libro', english: 'Book' },
    { spanish: 'Lápiz', english: 'Pencil' },
    { spanish: 'Llave', english: 'Key' },
    { spanish: 'Bolso', english: 'Bag' },
    { spanish: 'Gimnasio', english: 'Gym' },
    { spanish: 'Ratón', english: 'Mouse' },
    { spanish: 'Pollo', english: 'Chicken' }
];

let currentQuizIndex = 0;
let quizScore = 0;
let quizWords = [];

// Función para la síntesis de voz
function speak(text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
}

// Función para barajar un array (algoritmo de Fisher-Yates)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// --- Funciones para las Flashcards de la Tarea 1 ---

function createFlashcards() {
    words.forEach(word => {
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
        taskFlashcardsGrid.appendChild(cardContainer);
    });
}

// --- Funciones para el Quiz de la Tarea 1 ---

function startQuiz() {
    quizWords = [...words];
    shuffle(quizWords);
    currentQuizIndex = 0;
    quizScore = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    if (!taskQuizBox) {
        console.error("No se encontró el elemento del quiz en el HTML.");
        return;
    }
    taskQuizBox.style.display = 'block';
    taskScoreBox.style.display = 'none';

    const currentWord = quizWords[currentQuizIndex];
    taskQuestionText.textContent = `¿Qué significa "${currentWord.spanish}"?`;
    taskOptionsContainer.innerHTML = '';
    taskFeedbackElement.textContent = '';
    taskNextQuestionBtn.style.display = 'none';

    const options = [currentWord.english];
    const otherWords = words.filter(word => word.english !== currentWord.english);
    shuffle(otherWords);
    
    for (let i = 0; i < 3 && i < otherWords.length; i++) {
        options.push(otherWords[i].english);
    }
    shuffle(options);

    options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => selectQuizAnswer(option, currentWord.english));
        taskOptionsContainer.appendChild(button);
    });
}

function selectQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#task-options-container .quiz-option').forEach(btn => btn.disabled = true);
    
    if (selectedOption === correctAnswer) {
        quizScore++;
        taskFeedbackElement.textContent = '¡Correcto! 🎉';
        taskFeedbackElement.style.color = '#28a745';
    } else {
        taskFeedbackElement.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        taskFeedbackElement.style.color = '#dc3545';
    }

    taskNextQuestionBtn.style.display = 'block';
}

function showQuizFinalScore() {
    taskQuizBox.style.display = 'none';
    taskScoreBox.style.display = 'block';
    taskFinalScoreElement.textContent = `${quizScore} / ${quizWords.length}`;
    
    saveScore(quizScore, quizWords.length);
}

// Evento para reiniciar el quiz
if (taskRestartQuizBtn) {
    taskRestartQuizBtn.addEventListener('click', () => {
        startQuiz();
    });
}

// --- Funciones para la persistencia de datos y el historial ---

function getScores() {
    const scores = localStorage.getItem('task1-quiz-scores');
    return scores ? JSON.parse(scores) : [];
}

function saveScore(score, totalQuestions) {
    const scores = getScores();
    const now = new Date();
    const formattedDate = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
    
    scores.push({ score, totalQuestions, date: formattedDate });
    localStorage.setItem('task1-quiz-scores', JSON.stringify(scores));
    
    displayScores();
}

function displayScores() {
    const scores = getScores();
    if (!scoreHistoryList) return;
    scoreHistoryList.innerHTML = '';

    if (scores.length === 0) {
        scoreHistoryList.innerHTML = '<p class="no-history">Aún no hay resultados. ¡Haz un quiz para empezar!</p>';
    } else {
        scores.forEach((attempt, index) => {
            const scoreItem = document.createElement('div');
            scoreItem.classList.add('score-item');
            scoreItem.innerHTML = `
                <p><strong>Intento ${index + 1}:</strong> ${attempt.score} / ${attempt.totalQuestions}</p>
                <p class="score-date">Fecha: ${attempt.date}</p>
            `;
            scoreHistoryList.appendChild(scoreItem);
        });
    }
}

// --- Event listeners y llamadas de inicio ---

if (playPresentationBtn) {
    playPresentationBtn.addEventListener('click', () => {
        speak(presentationText);
    });
}

if (taskNextQuestionBtn) {
    taskNextQuestionBtn.addEventListener('click', () => {
        currentQuizIndex++;
        if (currentQuizIndex < quizWords.length) {
            showQuizQuestion();
        } else {
            showQuizFinalScore();
        }
    });
}

// Llamar a las funciones al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    createFlashcards();
    startQuiz();
    displayScores();
    startWritingPractice(); // <-- ¡Añade esto aquí!
});

// --- Elementos del DOM para la práctica de escritura ---
const writingPracticeBox = document.getElementById('writing-practice-box');
const writingPrompt = document.getElementById('writing-prompt');
const writingInput = document.getElementById('writing-input');
const checkButton = document.getElementById('check-button');
const nextWritingButton = document.getElementById('next-writing-button');
const writingFeedback = document.getElementById('writing-feedback');

// --- Datos para la práctica de escritura ---
// Incluye las palabras de la tarea y oraciones de la presentación personal.
const writingPrompts = [
    { type: 'word', spanish: 'Teléfono', english: 'Phone' },
    { type: 'word', spanish: 'Ventana', english: 'Window' },
    { type: 'word', spanish: 'Computadora', english: 'Computer' },
    { type: 'word', spanish: 'Libro', english: 'Book' },
    { type: 'word', spanish: 'Lápiz', english: 'Pencil' },
    { type: 'word', spanish: 'Llave', english: 'Key' },
    { type: 'word', spanish: 'Bolso', english: 'Bag' },
    { type: 'word', spanish: 'Gimnasio', english: 'Gym' },
    { type: 'word', spanish: 'Ratón', english: 'Mouse' },
    { type: 'word', spanish: 'Pollo', english: 'Chicken' },
    // Oraciones basadas en la presentación personal
    { type: 'sentence', prompt: 'Hello, my name is...', answer: 'Yeisi Yurleidy Diaz Andrade' },
    { type: 'sentence', prompt: 'I am a student at...', answer: 'UNAD' },
    { type: 'sentence', prompt: 'I am from...', answer: 'Colombia' },
    { type: 'sentence', prompt: 'I live in the municipality of...', answer: 'Linares, Nariño' }
];

let currentWritingPrompt = {};
let currentPromptIndex = 0;

// Función para iniciar la práctica de escritura
function startWritingPractice() {
    shuffle(writingPrompts);
    currentPromptIndex = 0;
    showWritingPrompt();
}

// Función para mostrar la siguiente pregunta
function showWritingPrompt() {
    currentWritingPrompt = writingPrompts[currentPromptIndex];
    
    if (currentWritingPrompt.type === 'word') {
        writingPrompt.textContent = `Escribe la traducción de: "${currentWritingPrompt.spanish}"`;
    } else {
        writingPrompt.textContent = `Completa la frase: "${currentWritingPrompt.prompt}"`;
    }
    
    writingInput.value = '';
    writingInput.disabled = false;
    writingFeedback.textContent = '';
    checkButton.style.display = 'inline-block';
    nextWritingButton.style.display = 'none';
}

// Función para verificar la respuesta
function checkAnswer() {
    const userAnswer = writingInput.value.trim().toLowerCase();
    const correctAnswer = currentWritingPrompt.english ? currentWritingPrompt.english.toLowerCase() : currentWritingPrompt.answer.toLowerCase();
    
    if (userAnswer === correctAnswer) {
        writingFeedback.textContent = '¡Correcto! 🎉';
        writingFeedback.style.color = '#28a745';
        writingInput.disabled = true;
        checkButton.style.display = 'none';
        nextWritingButton.style.display = 'block';
    } else {
        writingFeedback.textContent = `Inténtalo de nuevo. La respuesta era: "${correctAnswer}" 😥`;
        writingFeedback.style.color = '#dc3545';
    }
}

// Eventos de los botones de escritura
if (checkButton) {
    checkButton.addEventListener('click', checkAnswer);
}

if (nextWritingButton) {
    nextWritingButton.addEventListener('click', () => {
        currentPromptIndex++;
        if (currentPromptIndex < writingPrompts.length) {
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
}