const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackElement = document.getElementById('feedback');
const nextQuestionBtn = document.getElementById('next-question-btn');
const quizBox = document.getElementById('quiz-box');
const scoreBox = document.getElementById('score-box');
const finalScoreElement = document.getElementById('final-score');
const restartQuizBtn = document.getElementById('restart-quiz-btn');

// La misma lista de 60 palabras que ya tienes.
const words = [
    { spanish: 'Hola', english: 'Hello' }, { spanish: 'Adiós', english: 'Goodbye' }, { spanish: 'Gracias', english: 'Thank you' },
    { spanish: 'Por favor', english: 'Please' }, { spanish: 'Sí', english: 'Yes' }, { spanish: 'No', english: 'No' },
    { spanish: 'Amor', english: 'Love' }, { spanish: 'Familia', english: 'Family' }, { spanish: 'Amigo', english: 'Friend' },
    { spanish: 'Agua', english: 'Water' }, { spanish: 'Teléfono', english: 'Phone' }, { spanish: 'Ventana', english: 'Window' },
    { spanish: 'Computadora', english: 'Computer' }, { spanish: 'Libro', english: 'Book' }, { spanish: 'Lápiz', english: 'Pencil' },
    { spanish: 'Llave', english: 'Key' }, { spanish: 'Bolso', english: 'Bag' }, { spanish: 'Gimnasio', english: 'Gym' },
    { spanish: 'Ratón', english: 'Mouse' }, { spanish: 'Pollo', english: 'Chicken' }, { spanish: 'Casa', english: 'House' },
    { spanish: 'Comida', english: 'Food' }, { spanish: 'Perro', english: 'Dog' }, { spanish: 'Gato', english: 'Cat' },
    { spanish: 'Carro', english: 'Car' }, { spanish: 'Trabajo', english: 'Work' }, { spanish: 'Dinero', english: 'Money' },
    { spanish: 'Escuela', english: 'School' }, { spanish: 'Tiempo', english: 'Time' }, { spanish: 'Ayuda', english: 'Help' },
    { spanish: 'Ciudad', english: 'City' }, { spanish: 'País', english: 'Country' }, { spanish: 'Calle', english: 'Street' },
    { spanish: 'Día', english: 'Day' }, { spanish: 'Noche', english: 'Night' }, { spanish: 'Mañana', english: 'Morning' },
    { spanish: 'Tarde', english: 'Afternoon' }, { spanish: 'Bicicleta', english: 'Bicycle' }, { spanish: 'Sol', english: 'Sun' },
    { spanish: 'Luna', english: 'Moon' }, { spanish: 'Estrella', english: 'Star' }, { spanish: 'Tierra', english: 'Earth' },
    { spanish: 'Cielo', english: 'Sky' }, { spanish: 'Cama', english: 'Bed' }, { spanish: 'Mesa', english: 'Table' },
    { spanish: 'Silla', english: 'Chair' }, { spanish: 'Puerta', english: 'Door' }, { spanish: 'Ventilador', english: 'Fan' },
    { spanish: 'Televisión', english: 'Television' }, { spanish: 'Reloj', english: 'Clock' }, { spanish: 'Plato', english: 'Plate' },
    { spanish: 'Tenedor', english: 'Fork' }, { spanish: 'Cuchillo', english: 'Knife' }, { spanish: 'Cuchara', english: 'Spoon' },
    { spanish: 'Vaso', english: 'Glass' }, { spanish: 'Botella', english: 'Bottle' }, { spanish: 'Zapatos', english: 'Shoes' },
    { spanish: 'Sombrero', english: 'Hat' }, { spanish: 'Camisa', english: 'Shirt' }, { spanish: 'Pantalón', english: 'Pants' }
];

let currentQuestionIndex = 0;
let score = 0;
let quizQuestions = [];

// Función para barajar un array (algoritmo de Fisher-Yates)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Función para generar las preguntas del quiz
function generateQuiz() {
    // Tomamos una copia aleatoria de las palabras y la barajamos
    const wordsForQuiz = [...words];
    shuffle(wordsForQuiz);
    
    // Solo tomamos las primeras 10 preguntas para un quiz corto
    quizQuestions = wordsForQuiz.slice(0, 10);
    currentQuestionIndex = 0;
    score = 0;
    
    showQuestion();
}

// Función para mostrar la pregunta actual
function showQuestion() {
    // Aseguramos que la caja de quiz esté visible
    quizBox.style.display = 'block';
    scoreBox.style.display = 'none';

    // Obtenemos la pregunta actual
    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionText.textContent = `¿Qué significa "${currentQuestion.spanish}"?`;
    optionsContainer.innerHTML = '';
    feedbackElement.textContent = '';
    nextQuestionBtn.style.display = 'none';

    // Generamos las opciones de respuesta
    const options = [currentQuestion.english];
    const otherWords = words.filter(word => word.english !== currentQuestion.english);
    shuffle(otherWords);
    
    // Agregamos 3 opciones incorrectas
    for (let i = 0; i < 3; i++) {
        options.push(otherWords[i].english);
    }

    shuffle(options);

    // Creamos los botones de opción
    options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(option, currentQuestion.english));
        optionsContainer.appendChild(button);
    });
}

// Función que se ejecuta al seleccionar una respuesta
function selectAnswer(selectedOption, correctAnswer) {
    // Deshabilitamos los botones para evitar múltiples clics
    document.querySelectorAll('.quiz-option').forEach(btn => btn.disabled = true);
    
    if (selectedOption === correctAnswer) {
        score++;
        feedbackElement.textContent = '¡Correcto! 🎉';
        feedbackElement.style.color = '#28a745';
    } else {
        feedbackElement.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        feedbackElement.style.color = '#dc3545';
    }

    nextQuestionBtn.style.display = 'block';
}

// Evento para pasar a la siguiente pregunta
nextQuestionBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        showFinalScore();
    }
});

// Función para mostrar la puntuación final
function showFinalScore() {
    quizBox.style.display = 'none';
    scoreBox.style.display = 'block';
    finalScoreElement.textContent = `${score} / ${quizQuestions.length}`;
}

// Evento para reiniciar el quiz
restartQuizBtn.addEventListener('click', () => {
    generateQuiz();
});

// Inicializamos el quiz al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    generateQuiz();
});