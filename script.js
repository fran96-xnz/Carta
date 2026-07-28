//===============================
// FECHA OBJETIVO
//===============================
const targetDate = new Date("2026-08-16T13:00:00");

//===============================
// PREGUNTAS Y RESPUESTAS DEL QUIZ
//===============================
const questions = [
    {
        question: "1. ¿Cuál es mi comida NO favorita?",
        answer: ["higado", "hígado"] // Acepta con y sin tilde
    },
    {
        question: "2. ¿Cuál es mi color favorito?",
        answer: ["lila"]
    },
    {
        question: "3. ¿Cuál es mi género de música favorito?",
        answer: ["rock"]
    },
    {
        question: "4. ¿Qué número representa nuestro aniversario de conocernos?",
        answer: ["23"]
    },
    {
        question: "5. ¿Cuántas veces me puse en pedo?",
        answer: ["3", "tres"] // Acepta en número o en letras
    }
];

//===============================
// ELEMENTOS DEL DOM
//===============================
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const envelope = document.getElementById("envelope");
const lockedText = document.getElementById("lockedText");

const paper = document.querySelector(".paper");
const photo = document.querySelector(".photo");
const finalMessage = document.querySelector(".finalMessage");

const music = document.getElementById("music");
const background = document.getElementById("background");
const textContainer = document.getElementById("letterText");

// Elementos del Quiz
const quizBtn = document.getElementById("quizBtn");
const quizModal = document.getElementById("quizModal");
const closeQuiz = document.getElementById("closeQuiz");
const questionText = document.getElementById("questionText");
const answerInput = document.getElementById("answerInput");
const submitAnswerBtn = document.getElementById("submitAnswerBtn");
const quizStep = document.getElementById("quizStep");
const quizError = document.getElementById("quizError");

//===============================
// TEXTO DE LA CARTA
//===============================
const letter = `Si estás leyendo esto... significa que llegó el día.

Durante mucho tiempo estas palabras permanecieron ocultas, esperando el momento exacto para aparecer. No porque fueran un secreto, sino porque había una fecha que merecía guardarlas.

16 de agosto.

Hoy ya no es un día cualquiera.

Hoy es el día en que la distancia deja de ser la protagonista para darle lugar a algo mucho más importante: nuestro primer encuentro.

Durante meses imaginé este momento una y otra vez. Me pregunté cómo sería verte acercarte, cuál sería tu primera sonrisa, si los nervios me dejarían hablar o si simplemente iba a quedarme mirándote.

Porque sí...

Después de tantas llamadas, mensajes, noches compartidas a la distancia, risas, sueños y promesas...

Por fin llegó el instante que tanto esperamos.

No sé qué estará pasando mientras lees esto.

Quizás falten unas horas para abrazarnos...

Quizás solo unos minutos...

Pero estoy completamente seguro de algo...

Este será uno de los recuerdos más importantes de mi vida.

Gracias por haber recorrido este camino conmigo.

Te quiero muchísimo amor ❤️`;

//===============================
// CONTADOR Y DESBLOQUEO AUTOMÁTICO
//===============================
let isUnlocked = false;

function updateCountdown(){
    const now = new Date();
    const diff = targetDate - now;

    if(diff <= 0){
        days.textContent = "0";
        hours.textContent = "0";
        minutes.textContent = "0";
        seconds.textContent = "0";

        if(!isUnlocked){
            isUnlocked = true;
            unlockLetter();
        }
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    days.textContent = d;
    hours.textContent = h;
    minutes.textContent = m;
    seconds.textContent = s;
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();

//===============================
// LÓGICA DEL QUIZ (RESPUESTA MANUAL)
//===============================
let currentQuestion = 0;

quizBtn.addEventListener("click", () => {
    currentQuestion = 0;
    quizError.textContent = "";
    quizModal.style.display = "flex";
    loadQuestion();
});

closeQuiz.addEventListener("click", () => {
    quizModal.style.display = "none";
});

function loadQuestion(){
    quizError.textContent = "";
    answerInput.value = "";
    const q = questions[currentQuestion];
    quizStep.textContent = `Pregunta ${currentQuestion + 1} de ${questions.length}`;
    questionText.textContent = q.question;
    setTimeout(() => answerInput.focus(), 100);
}

function checkAnswer(){
    const userAnswer = answerInput.value.trim().toLowerCase();
    const validAnswers = questions[currentQuestion].answer;

    if(userAnswer === ""){
        quizError.textContent = "⚠️ Por favor, escribe una respuesta.";
        return;
    }

    // Compara la respuesta dada con las opciones válidas
    const isCorrect = validAnswers.some(ans => ans.toLowerCase() === userAnswer);

    if(isCorrect){
        currentQuestion++;
        if(currentQuestion < questions.length){
            loadQuestion();
        } else {
            // Ganó el desafío -> Desbloquea la carta
            quizModal.style.display = "none";
            quizBtn.style.display = "none";
            if(!isUnlocked){
                isUnlocked = true;
                unlockLetter();
            }
        }
    } else {
        // Respuesta incorrecta -> Muestra aviso y REINICIA a la pregunta 1
        quizError.textContent = "❌ ¡Ups! Respuesta incorrecta. ¡El desafío se reinicia desde la pregunta 1! ❤️";
        answerInput.value = "";
        
        setTimeout(() => {
            currentQuestion = 0;
            loadQuestion();
        }, 2200);
    }
}

submitAnswerBtn.addEventListener("click", checkAnswer);

answerInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter"){
        checkAnswer();
    }
});

//===============================
// ABRIR SOBRE Y EMPEZAR LECTURA
//===============================
function unlockLetter(){
    clearInterval(timer);
    envelope.classList.add("open");
    lockedText.style.display = "none";
    quizBtn.style.display = "none";
    background.classList.add("night");

    paper.scrollTop = 0;

    playMusic();
    setTimeout(typeLetter, 1600);
}

//==========================================
// EFECTO MÁQUINA DE ESCRIBIR INTELIGENTE
//==========================================
let index = 0;
let isUserScrolling = false;

paper.addEventListener("touchstart", () => { isUserScrolling = true; });
paper.addEventListener("mousedown", () => { isUserScrolling = true; });
paper.addEventListener("wheel", () => { isUserScrolling = true; });

function typeLetter(){
    if(index < letter.length){
        textContainer.textContent += letter.charAt(index);
        index++;
        
        if(!isUserScrolling){
            paper.scrollTop = paper.scrollHeight;
        }
        
        setTimeout(typeLetter, 30);
    } else {
        showPhoto();
    }
}

//==========================================
// FOTO Y MENSAJE FINAL
//==========================================
function showPhoto(){
    photo.style.display = "flex";
    setTimeout(() => {
        photo.classList.add("show");
        paper.scrollTo({ top: paper.scrollHeight, behavior: 'smooth' });
    }, 100);
    setTimeout(showFinalMessage, 1200);
}

function showFinalMessage(){
    finalMessage.style.display = "block";
    setTimeout(() => {
        finalMessage.classList.add("show");
        paper.scrollTo({ top: paper.scrollHeight, behavior: 'smooth' });
        createHeartExplosion();
    }, 100);
}

//==========================================
// MÚSICA Y EFECTOS
//==========================================
function playMusic(){
    if(!music) return;
    music.volume = 0.35;
    music.play().catch(() => {
        console.log("El navegador requiere interacción previa para audio.");
    });
}

function createHeart(){
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 800);

function createHeartExplosion(){
    for(let i = 0; i < 50; i++){
        setTimeout(() => {
            createHeart();
        }, i * 70);
    }
}

photo.addEventListener("click", () => {
    if(envelope.classList.contains("open")){
        alert("❤️ Gracias por llegar a mi vida ❤️");
        createHeartExplosion();
    }
});

document.querySelector(".title").addEventListener("dblclick", () => {
    createHeartExplosion();
});