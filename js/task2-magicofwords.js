const task2MagicFlashcardsGrid = document.getElementById('task2-magic-flashcards-grid');
const magicQuizBox = document.getElementById('magic-quiz-box');
const magicQuestionText = document.getElementById('magic-question-text');
const magicOptionsContainer = document.getElementById('magic-options-container');
const magicFeedback = document.getElementById('magic-feedback');
const magicNextBtn = document.getElementById('magic-next-btn');

const magicWords = [
    { spanish: 'poder místico', english: 'mystic power' },
    { spanish: 'engaño', english: 'trick' },
    { spanish: 'espíritus', english: 'spirits' },
    { spanish: 'prohibiciones', english: 'prohibitions' },
    { spanish: 'respeto', english: 'respect' }
];

const magicQuizQuestions = [
    {
        question: '¿Qué se creía en Borneao que se debía hacer si un niño estaba enfermo?',
        options: ['Ocultar su verdadero nombre.', 'Cambiar su nombre para engañar a los espíritus.', 'Intercambiar su nombre con otra persona.', 'Escribir el nombre del emperador.'],
        answer: 'Cambiar su nombre para engañar a los espíritus.'
    },
    {
        question: 'En Etiopía, ¿por qué se le oculta a un niño su verdadero nombre?',
        options: ['Para que lo usen solo la familia.', 'Porque se cree que conocerlo te da poder sobre él.', 'Para protegerlo de los dioses.', 'Porque los nombres son prohibidos.'],
        answer: 'Porque se cree que conocerlo te da poder sobre él.'
    },
    {
        question: '¿Qué significaba el intercambio de nombres en las islas Marquesas?',
        options: ['Un ritual para cambiar de edad.', 'Una señal de respeto y de intercambio de responsabilidades.', 'Una forma de burlar a los espíritus.', 'Una prohibición religiosa.'],
        answer: 'Una señal de respeto y de intercambio de responsabilidades.'
    },
];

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
}

// Lógica de las flashcards
function createFlashcards() {
    magicWords.forEach(word => {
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
        task2MagicFlashcardsGrid.appendChild(cardContainer);
    });
}

// Lógica del quiz
function startQuiz() {
    shuffle(magicQuizQuestions);
    currentQuizIndex = 0;
    quizScore = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    const currentQuestion = magicQuizQuestions[currentQuizIndex];
    magicQuestionText.textContent = currentQuestion.question;
    magicOptionsContainer.innerHTML = '';
    magicFeedback.textContent = '';
    magicNextBtn.style.display = 'none';
    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkQuizAnswer(option, currentQuestion.answer));
        magicOptionsContainer.appendChild(button);
    });
}

function checkQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#magic-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        magicFeedback.textContent = '¡Correcto! 🎉';
        magicFeedback.style.color = '#28a745';
        quizScore++;
    } else {
        magicFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        magicFeedback.style.color = '#dc3545';
    }
    magicNextBtn.style.display = 'block';
}

magicNextBtn.addEventListener('click', () => {
    currentQuizIndex++;
    if (currentQuizIndex < magicQuizQuestions.length) {
        showQuizQuestion();
    } else {
        magicQuestionText.textContent = `¡Quiz completado! Tu puntuación es ${quizScore}/${magicQuizQuestions.length}`;
        magicOptionsContainer.innerHTML = '';
        magicFeedback.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        magicNextBtn.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startQuiz);
        magicOptionsContainer.appendChild(restartBtn);
        quizScore = 0;
    }
});

document.addEventListener('DOMContentLoaded', () => {
    createFlashcards();
    startQuiz();
});