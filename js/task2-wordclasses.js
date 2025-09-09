// --- Elementos del DOM ---
const wordOrderBox = document.getElementById('word-order-box');
const correctSentence = document.getElementById('correct-sentence');
const wordsToSort = document.getElementById('words-to-sort');
const checkOrderBtn = document.getElementById('check-order-btn');
const orderFeedback = document.getElementById('order-feedback');

// --- Oraciones de práctica (sujeto + verbo) ---
const sentencesToOrder = [
    { text: "Lightning flashed", words: ["flashed", "Lightning"] },
    { text: "The sun shines", words: ["shines", "The", "sun"] },
    { text: "The dog runs", words: ["runs", "The", "dog"] },
    { text: "The birds fly", words: ["fly", "The", "birds"] }
];

let currentSentenceIndex = 0;

// --- Lógica del ejercicio de arrastrar y soltar ---
let draggedItem = null;

function createDraggableWords(sentence) {
    wordsToSort.innerHTML = '';
    const shuffledWords = shuffle([...sentence.words]);

    shuffledWords.forEach(word => {
        const wordElement = document.createElement('div');
        wordElement.textContent = word;
        wordElement.classList.add('draggable-word');
        wordElement.setAttribute('draggable', true);
        wordsToSort.appendChild(wordElement);
    });
}

function handleDragStart(e) {
    draggedItem = e.target;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.outerHTML);
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    if (draggedItem !== e.target && e.target.classList.contains('draggable-word')) {
        const originalIndex = Array.from(wordsToSort.children).indexOf(draggedItem);
        const targetIndex = Array.from(wordsToSort.children).indexOf(e.target);

        if (originalIndex > targetIndex) {
            wordsToSort.insertBefore(draggedItem, e.target);
        } else {
            wordsToSort.insertBefore(draggedItem, e.target.nextSibling);
        }
    }
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function checkOrder() {
    const orderedWords = Array.from(wordsToSort.children).map(child => child.textContent);
    const correctOrder = sentencesToOrder[currentSentenceIndex].text.split(' ');
    
    if (JSON.stringify(orderedWords) === JSON.stringify(correctOrder)) {
        orderFeedback.textContent = '¡Correcto! 🎉';
        orderFeedback.style.color = '#28a745';
        checkOrderBtn.textContent = 'Siguiente Oración';
        checkOrderBtn.removeEventListener('click', checkOrder);
        checkOrderBtn.addEventListener('click', nextSentence);
    } else {
        orderFeedback.textContent = 'Incorrecto. Inténtalo de nuevo. 😥';
        orderFeedback.style.color = '#dc3545';
    }
}

function nextSentence() {
    currentSentenceIndex++;
    if (currentSentenceIndex < sentencesToOrder.length) {
        startWordOrderPractice();
    } else {
        orderFeedback.textContent = '¡Has completado todos los ejercicios! Puedes reiniciar la página.';
        orderFeedback.style.color = '#007bff';
        wordsToSort.innerHTML = '';
        checkOrderBtn.style.display = 'none';
    }
}

function startWordOrderPractice() {
    correctSentence.textContent = sentencesToOrder[currentSentenceIndex].text;
    createDraggableWords(sentencesToOrder[currentSentenceIndex]);
    orderFeedback.textContent = '';
    checkOrderBtn.textContent = 'Verificar';
    checkOrderBtn.removeEventListener('click', nextSentence);
    checkOrderBtn.addEventListener('click', checkOrder);
}

// --- Llamadas iniciales y Eventos ---
document.addEventListener('DOMContentLoaded', () => {
    startWordOrderPractice();
});

wordsToSort.addEventListener('dragstart', handleDragStart);
wordsToSort.addEventListener('dragover', handleDragOver);
wordsToSort.addEventListener('drop', handleDrop);