const flashcardsGrid = document.getElementById('flashcards-grid');
const paginationControls = document.getElementById('pagination-controls');

// Lista de 60 palabras únicas para principiantes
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

const ITEMS_PER_PAGE = 30;
let currentPage = 1;

// Función para la síntesis de voz
function speak(text) {
    // Si ya hay algo en el proceso de hablar, lo detenemos
    window.speechSynthesis.cancel();
    
    // Creamos una nueva instancia de la API de voz
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configuramos el idioma. 'en-US' es una opción estándar para inglés.
    utterance.lang = 'en-US';
    
    // Configuramos un volumen y una velocidad, si es necesario
    utterance.volume = 1;
    utterance.rate = 1;
    
    // Iniciamos la pronunciación
    window.speechSynthesis.speak(utterance);
}

function displayFlashcards(page) {
    flashcardsGrid.innerHTML = '';
    
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const wordsToShow = words.slice(startIndex, endIndex);

    wordsToShow.forEach(word => {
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
            // Llamamos a la nueva función `speak` con la palabra en inglés
            speak(word.english);
        });
        
        cardContainer.addEventListener('mouseleave', () => {
            card.classList.remove('flipped');
            // Opcional: detenemos la pronunciación cuando el mouse se va
            window.speechSynthesis.cancel();
        });

        cardContainer.appendChild(card);
        flashcardsGrid.appendChild(cardContainer);
    });
}

function setupPagination() {
    paginationControls.innerHTML = '';
    const pageCount = Math.ceil(words.length / ITEMS_PER_PAGE);

    for (let i = 1; i <= pageCount; i++) {
        const pageButton = document.createElement('button');
        pageButton.classList.add('page-button');
        pageButton.textContent = i;
        
        if (i === currentPage) {
            pageButton.classList.add('active');
        }

        pageButton.addEventListener('click', () => {
            currentPage = i;
            displayFlashcards(currentPage);
            document.querySelectorAll('.page-button').forEach(btn => btn.classList.remove('active'));
            pageButton.classList.add('active');
        });

        paginationControls.appendChild(pageButton);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    displayFlashcards(currentPage);
    setupPagination();
});