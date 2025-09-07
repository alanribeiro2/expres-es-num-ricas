const questions = [
   
    // --- Grupo 1: Ler, escrever e comparar números naturais e racionais ---
    {
      "question": "1. Qual das alternativas representa o número 'seiscentos e noventa e um'?",
      "options": ["60091", "691", "6901", "619"],
      "answer": 1,
      "user_answer": null
    },
    {
      "question": "2. Qual dos números é maior: 1,75 ou 1,7?",
      "options": ["1,75", "1,7", "Ambos são iguais", "É impossível saber"],
      "answer": 0,
      "user_answer": null
    },
    {
      "question": "3. Como se escreve a fração 1/4 por extenso?",
      "options": ["quatro um", "um quarto", "um sobre quatro", "um de quatro"],
      "answer": 1,
      "user_answer": null
    },
    {
      "question": "4. Qual número é equivalente a 0.2?",
      "options": ["1/2", "2/10", "1/5", "Ambos 2/10 e 1/5"],
      "answer": 3,
      "user_answer": null
    },
    
    // --- Grupo 2: Problemas com as 4 operações e expressões numéricas ---
    {
      "question": "5. Qual o resultado de (8 + 4) * 2?",
      "options": ["24", "16", "14", "20"],
      "answer": 0,
      "user_answer": null
    },
    {
      "question": "6. Se um livro custa R$25,00 e você dá R$100,00 para pagar, qual o seu troco?",
      "options": ["R$75,00", "R$25,00", "R$125,00", "R$50,00"],
      "answer": 0,
      "user_answer": null
    },
    {
      "question": "7. Qual o valor de (12 - 3) + 2 \\times 5?",
      "options": ["55", "19", "23", "30"],
      "answer": 1,
      "user_answer": null
    },
    {
      "question": "8. Em um mercado, 40 laranjas são divididas em 5 sacolas. Quantas laranjas há em cada sacola?",
      "options": ["5", "8", "10", "4"],
      "answer": 1,
      "user_answer": null
    },
    
    // --- Grupo 3: Múltiplos, divisores, MMC e MDC ---
    {
      "question": "9. Qual dos números abaixo é um múltiplo de 3?",
      "options": ["10", "13", "18", "20"],
      "answer": 2,
      "user_answer": null
    },
    {
      "question": "10. Qual é o maior divisor comum (MDC) entre 8 e 12?",
      "options": ["2", "4", "8", "1"],
      "answer": 1,
      "user_answer": null
    },
    {
      "question": "11. Qual é o menor múltiplo comum (MMC) entre 6 e 9?",
      "options": ["18", "3", "36", "54"],
      "answer": 0,
      "user_answer": null
    },
    {
      "question": "12. Qual dos números abaixo é um divisor de 24?",
      "options": ["7", "9", "10", "6"],
      "answer": 3,
      "user_answer": null
    },

    // --- Grupo 4: Frações, decimais e porcentagem ---
    {
      "question": "13. Qual é a forma decimal da fração 1/2?",
      "options": ["0,2", "0,5", "1,2", "2,1"],
      "answer": 1,
      "user_answer": null
    },
    {
      "question": "14. A porcentagem de 25% é igual a qual fração?",
      "options": ["1/2", "1/3", "1/4", "2/5"],
      "answer": 2,
      "user_answer": null
    },
    {
      "question": "15. Se você tem 10% de desconto em um produto de R$80,00, qual é o valor do desconto?",
      "options": ["R$10,00", "R$8,00", "R$70,00", "R$7,00"],
      "answer": 1,
      "user_answer": null
    },
    {
      "question": "16. Qual é a forma de porcentagem do número decimal 0.7?",
      "options": ["7%", "70%", "0.7%", "17%"],
      "answer": 1,
      "user_answer": null
    }
];

const FORM_ENDPOINT = "https://formspree.io/f/xkgvkvvk"; // SUA URL DO FORMSPREE!

let currentQuestionIndex = 0;
let score = 0;
let studentName = "";

const quizContainer = document.getElementById('quiz-container');
const nextButton = document.getElementById('next-btn');
const startButton = document.getElementById('start-btn');
const studentNameInput = document.getElementById('student-name');
const startContainer = document.getElementById('start-container');

// Evento para começar o jogo
startButton.addEventListener('click', () => {
    studentName = studentNameInput.value.trim();
    if (studentName) {
        startContainer.style.display = 'none';
        quizContainer.style.display = 'block';
        showQuestion();
    } else {
        alert("Por favor, digite seu nome.");
    }
});

// Exibe a pergunta atual
function showQuestion() {
    if (currentQuestionIndex >= questions.length) {
        sendResults();
        return;
    }

    const q = questions[currentQuestionIndex];
    quizContainer.innerHTML = `
        <div class="question">${q.question}</div>
        <ul class="options-container">
            ${q.options.map((option, index) => `
                <li><button class="option-btn" onclick="checkAnswer(${index})">${option}</button></li>
            `).join('')}
        </ul>
    `;
    nextButton.style.display = 'none';
}

// Verifica a resposta do aluno e salva
function checkAnswer(selectedIndex) {
    const q = questions[currentQuestionIndex];
    q.user_answer = selectedIndex;
    const isCorrect = selectedIndex === q.answer;
    
    if (isCorrect) {
        score++;
    }

    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);
    nextButton.style.display = 'block';
}

// Envia os resultados para o e-mail
async function sendResults() {
    quizContainer.innerHTML = `
        <div class="final-message">
            <h2>Atividade Concluída!</h2>
            <p>Obrigado, ${studentName}. Seus resultados foram enviados para o professor.</p>
        </div>
    `;
    nextButton.style.display = 'none';

    const results = questions.map((q, index) => {
        const status = q.user_answer === q.answer ? 'Correta' : 'Incorreta';
        return {
            question_number: index + 1,
            user_answer: q.options[q.user_answer],
            correct_answer: q.options[q.answer],
            status: status
        };
    });

    const data = {
        name: studentName,
        score: `${score}/${questions.length}`,
        results: results
    };
    
    try {
        await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    } catch (error) {
        console.error('Erro ao enviar os dados:', error);
    }
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion();
});