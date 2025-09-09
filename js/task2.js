// Elementos del DOM
const selfDescriptionTextarea = document.getElementById('self-description-textarea');
const speakDescriptionBtn = document.getElementById('speak-description-btn');
const task2FlashcardsGrid = document.getElementById('task2-flashcards-grid');
const interactionQuizBox = document.getElementById('interaction-quiz-box');
const interactionQuestionText = document.getElementById('interaction-question-text');
const interactionOptionsContainer = document.getElementById('interaction-options-container');
const interactionFeedback = document.getElementById('interaction-feedback');
const interactionNextBtn = document.getElementById('interaction-next-btn');

// Datos para las flashcards de descripción física
const descriptionWords = [
    { spanish: 'Alto/a', english: 'Tall' },
    { spanish: 'Estatura media', english: 'Medium height' },
    { spanish: 'Bajo/a', english: 'Short' },
    { spanish: 'Promedio', english: 'Average' },
];

// Datos para el quiz de interacción
const interactionQuestions = [
    {
        spanish: '¿Cuál es tu nombre?',
        english: 'What\'s your name?',
        options: ['What\'s your name?', 'How old are you?', 'Where are you from?', 'How do you spell that?']
    },
    {
        spanish: '¿Cómo se deletrea eso?',
        english: 'How do you spell that?',
        options: ['How old are you?', 'How do you spell that?', 'What\'s your name?', 'Where do you live?']
    },
    {
        spanish: '¿Cuántos años tienes?',
        english: 'How old are you?',
        options: ['What\'s your name?', 'How old are you?', 'Where are you from?', 'Do you have pets?']
    }
];

let currentInteractionIndex = 0;

// Función para la síntesis de voz (para la autodescripción)
function speak(text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
}

// Función para barajar un array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Lógica de las flashcards de descripción
function createDescriptionFlashcards() {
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
        task2FlashcardsGrid.appendChild(cardContainer);
    });
}

// Lógica del quiz de interacción
function startInteractionQuiz() {
    shuffle(interactionQuestions);
    currentInteractionIndex = 0;
    showInteractionQuestion();
}

function showInteractionQuestion() {
    const currentQuestion = interactionQuestions[currentInteractionIndex];
    interactionQuestionText.textContent = `¿Cuál es la traducción de: "${currentQuestion.spanish}"?`;
    interactionOptionsContainer.innerHTML = '';
    interactionFeedback.textContent = '';
    interactionNextBtn.style.display = 'none';

    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkInteractionAnswer(option, currentQuestion.english));
        interactionOptionsContainer.appendChild(button);
    });
}

function checkInteractionAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#interaction-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        interactionFeedback.textContent = '¡Correcto! 🎉';
        interactionFeedback.style.color = '#28a745';
    } else {
        interactionFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        interactionFeedback.style.color = '#dc3545';
    }
    interactionNextBtn.style.display = 'block';
}

interactionNextBtn.addEventListener('click', () => {
    currentInteractionIndex++;
    if (currentInteractionIndex < interactionQuestions.length) {
        showInteractionQuestion();
    } else {
        interactionQuestionText.textContent = '¡Quiz de interacción completado!';
        interactionOptionsContainer.innerHTML = '';
        interactionFeedback.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        interactionNextBtn.style.display = 'none';
        
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startInteractionQuiz);
        interactionOptionsContainer.appendChild(restartBtn);
    }
});

// Eventos y llamadas al iniciar
speakDescriptionBtn.addEventListener('click', () => {
    const text = selfDescriptionTextarea.value || selfDescriptionTextarea.placeholder;
    speak(text);
});

document.addEventListener('DOMContentLoaded', () => {
    createDescriptionFlashcards();
    startInteractionQuiz();
});