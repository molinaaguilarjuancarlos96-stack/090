// =========================================================================
// 1. BASE DE DATOS DE EXÁMENES
// =========================================================================
const examenes = [
    {
        id: "beca18-2025",
        titulo: "Beca 18 - Convocatoria 2025",
        tiempo: 60, // Tiempo en minutos
        preguntas: [
            {
                id: 1,
                pregunta: "En una empresa se fabrican pernos, los cuales se colocan en bolsas. En cada bolsa se coloca 2⁵ × 3³ pernos. Además, estas bolsas se colocan en paquetes de 2⁴ × 3 bolsas. Para realizar un envío a Arequipa se preparan 2 cajas que contienen 2² × 3² paquetes. ¿Cuántos pernos se enviarán a Arequipa?",
                opciones: [
                    "2¹¹ × 3⁶ pernos.",
                    "2¹¹ × 3⁵ pernos.",
                    "2¹² × 3⁶ pernos.",
                    "2² × 3¹⁸ pernos."
                ],
                correcta: 0
            },
            {
                id: 2,
                pregunta: "María prestó S/500 a su amigo Juan para invertir en un negocio con una tasa de interés simple del 40% anual y un plazo de 6 meses. ¿Cuál es el monto que devolverá Juan a María al término del plazo establecido para su préstamo?",
                opciones: [
                    "S/600.00",
                    "S/620.00",
                    "S/740.00",
                    "S/524.00"
                ],
                correcta: 0
            },
            {
                id: 3,
                pregunta: "Sandra es bióloga y se dedica a estudiar el crecimiento de los árboles. Según su investigación si un árbol crece menos de 15 cm en un año requiere fertilización. Hace un año, uno de los árboles medía 6 metros, desde entonces, el árbol ha crecido 12 cm respecto al año anterior. ¿Qué es lo que reportará Sandra sobre este árbol?",
                opciones: [
                    "El árbol no requiere fertilización porque ahora mide 6,12 m.",
                    "El árbol requiere fertilización porque mide menos de 6,15 m.",
                    "El árbol no requiere fertilización porque ha crecido 12 cm.",
                    "El árbol requiere fertilización porque ahora mide más de 6,15 m."
                ],
                correcta: 1
            },
            {
                id: 4,
                pregunta: "Se sabe que algunas raíces cuadradas tienen infinitas cifras decimales, por ejemplo: √5 = 2,2360679774... ¿Cuál es el valor aproximado a las centésimas de √5?",
                opciones: [
                    "2,2",
                    "2,24",
                    "2,23",
                    "2,236"
                ],
                correcta: 1
            },
            {
                id: 5,
                pregunta: `La masa del átomo de Hierro es 166 × 10⁻²⁹ Kg. ¿Cuál es la masa de este átomo expresada en notación científica? <br><br>
                pregunta:<img src="img/12.jpg" class="img-pregunta-comun" style="width: 377px;"
                <br></br>`,
                opciones: [
                    "1,66 × 10⁻²⁷ kg",
                    "0,166 × 10⁻²⁸ kg",
                    "1,66 × 10⁻²⁹ kg",
                    "16,6 × 10⁻²⁶ kg"
                ],
                correcta: 0
            },
            {
                id: 6,
                pregunta: "Para los invitados de una fiesta, se sirvieron agua y limonada en vasos tal como se ilustra en el siguiente gráfico:<br><br><img src='https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=500&q=80' class='img-pregunta' alt='Vasos de referencia'><br>Según esta situación, ¿cuál de las siguientes afirmaciones es correcta?",
                opciones: [
                    "La cantidad de vasos de agua es 3/8 de la cantidad de vasos de limonada",
                    "La cantidad de vasos de agua es 5/3 de la cantidad de vasos de limonada",
                    "La cantidad de vasos de agua es 8/3 de la cantidad de vasos de limonada",
                    "La cantidad de vasos de agua es 3/5 de la cantidad de vasos de limonada"
                ],
                correcta: 3
            }
        ]
    }
];

// =========================================================================
// 2. VARIABLES CONTROLADORAS DEL ESTADO
// =========================================================================
let examenSeleccionado = null;
let countdownInterval = null;
let tiempoTotalSegundos = 0;
let tiempoRestante = 0;

// Elementos de la interfaz (DOM)
let listaExamenesElement, welcomeScreen, quizContainer, resultsContainer, examHeader;
let timerText, examTitle, btnStart, btnFinish, btnRestart, preguntasContainer, scoreText;

// =========================================================================
// 3. LÓGICA Y RENDERIZADO DE LA INTERFAZ
// =========================================================================

function cargarMenuExamenes() {
    const lista = document.getElementById('lista-examenes');
    lista.innerHTML = "";

    // 1. Agregar la imagen de inicio en el sidebar
    lista.innerHTML = `
        <div class="sidebar-brand">
            <img src="img/12.jpg" class="img-pregunta-comun" style="width: 50px;">
        </div>
    `;

    examenes.forEach(exam => {
        const div = document.createElement('div');
        div.className = "exam-card";
        div.innerHTML = `<span>${exam.titulo}</span>`;
        
        div.onclick = () => {
            // Lógica para marcar el activo
            document.querySelectorAll('.exam-card').forEach(el => el.classList.remove('active'));
            div.classList.add('active'); // Aquí se aplica el subrayado azul
            
            seleccionarExamen(exam);
        };
        lista.appendChild(div);
    });
}

function seleccionarExamen(exam) {
    if (countdownInterval !== null) return; // Bloquear si ya hay un examen activo

    examenSeleccionado = exam;
    
    document.getElementById('welcome-title').innerText = exam.titulo;
    document.getElementById('welcome-desc').innerText = `Este simulacro consta de ${exam.preguntas.length} preguntas recopiladas del examen real. Dispones de un tiempo límite de ${exam.tiempo} minutos para resolverlo de forma continua.`;
    
    if (btnStart) btnStart.classList.remove('hidden');
    
    if (quizContainer) quizContainer.classList.add('hidden');
    if (resultsContainer) resultsContainer.classList.add('hidden');
    if (examHeader) examHeader.classList.add('hidden');
    if (welcomeScreen) welcomeScreen.classList.remove('hidden');
}

function iniciarSimulacro() {
    if (!examenSeleccionado) return;

    // 1. Desaparecer la barra lateral inmediatamente (Al primer clic)
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.add('hidden');
    }

    // 2. Controlar la visibilidad de las pantallas
    if (welcomeScreen) welcomeScreen.classList.add('hidden');
    if (resultsContainer) resultsContainer.classList.add('hidden'); // Asegura que no choque con resultados
    if (examHeader) examHeader.classList.remove('hidden');
    if (quizContainer) quizContainer.classList.remove('hidden');

    // 3. Configurar el título del examen
    if (examTitle) examTitle.innerText = examenSeleccionado.titulo;

    // 4. Renderizar las preguntas en la pantalla expandida
    mostrarPreguntasHTML(examenSeleccionado.preguntas);

    // 5. Inicializar el cronómetro
    tiempoTotalSegundos = examenSeleccionado.tiempo * 60;
    tiempoRestante = tiempoTotalSegundos;
    actualizarRelojVisual();

    // Limpiar intervalos previos para evitar que acelere el tiempo
    if (countdownInterval) clearInterval(countdownInterval);

    countdownInterval = setInterval(() => {
        tiempoRestante--;
        actualizarRelojVisual();

        if (tiempoRestante <= 0) {
            finalizarSimulacro();
        }
    }, 1000);
}

function reiniciarApp() {
    // 1. Detener por completo el reloj si seguía corriendo
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }

    // 2. Hacer que la barra lateral regrese a su posición original
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.remove('hidden');
    }
    
    // 3. Resetear pantallas al estado base de bienvenida
    if (quizContainer) quizContainer.classList.add('hidden');
    if (examHeader) examHeader.classList.add('hidden');
    if (resultsContainer) resultsContainer.classList.add('hidden');
    if (welcomeScreen) welcomeScreen.classList.remove('hidden');
    if (btnStart) btnStart.classList.add('hidden'); // Oculta el botón hasta que elijan otro examen
    
    // 4. Limpiar el examen seleccionado de la memoria
    examenSeleccionado = null;
    
    // 5. Restaurar textos por defecto del home
    const wTitle = document.getElementById('welcome-title');
    const wDesc = document.getElementById('welcome-desc');
    if (wTitle) wTitle.innerText = "¡Bienvenido al Simulador Profesional!";
    if (wDesc) wDesc.innerText = "Elige uno de los exámenes del menú de la izquierda para medir tus conocimientos y entrenar tu gestión del tiempo bajo condiciones reales.";
}

function mostrarPreguntasHTML(preguntas) {
    if (!preguntasContainer) return;
    preguntasContainer.innerHTML = "";

    preguntas.forEach((p, i) => {
        let opcionesHTML = "";
        p.opciones.forEach((opcion, j) => {
            opcionesHTML += `
                <div class="opcion">
                    <input type="radio" id="p-${i}-o-${j}" name="pregunta-${i}" value="${j}">
                    <label for="p-${i}-o-${j}">${opcion}</label>
                </div>
            `;
        });

        const div = document.createElement('div');
        div.className = 'pregunta-block';
        div.innerHTML = `
            <p class="pregunta-texto"><strong>${i + 1}.</strong> ${p.pregunta}</p>
            <div class="opciones-contenedor">${opcionesHTML}</div>
        `;
        preguntasContainer.appendChild(div);
    });
}

function actualizarRelojVisual() {
    if (!timerText) return;
    const min = Math.floor(tiempoRestante / 60);
    const seg = tiempoRestante % 60;
    timerText.innerText = `${min.toString().padStart(2, '0')}:${seg.toString().padStart(2, '0')}`;
}

function finalizarSimulacro() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }

    // Reactivar barra lateral
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.style.pointerEvents = "auto";
        sidebar.style.opacity = "1";
    }

    const tiempoEmpleado = tiempoTotalSegundos - tiempoRestante;
    const minEmp = Math.floor(tiempoEmpleado / 60);
    const segEmp = tiempoEmpleado % 60;
    const textoTiempo = `${minEmp} min y ${segEmp.toString().padStart(2, '0')} seg`;

    let correctas = 0;
    const preguntas = examenSeleccionado.preguntas;

    preguntas.forEach((p, i) => {
        const opciones = document.getElementsByName(`pregunta-${i}`);
        let seleccionada = -1;
        for (let j = 0; j < opciones.length; j++) {
            if (opciones[j].checked) {
                seleccionada = parseInt(opciones[j].value);
                break;
            }
        }
        if (seleccionada === p.correcta) {
            correctas++;
        }
    });

    const porcentaje = (correctas / preguntas.length) * 100;
    let emoji = "😐";
    let mensajeEstado = "¡Buen intento!";
    let colorEstado = "var(--warning, #f59e0b)";

    if (porcentaje >= 75) {
        emoji = "😎";
        mensajeEstado = "¡Excelente trabajo, aprobaste!";
        colorEstado = "var(--success, #10b981)";
    } else if (porcentaje < 40) {
        emoji = "😢";
        mensajeEstado = "Necesitas repasar un poco más";
        colorEstado = "var(--danger, #ef4444)";
    }

    const resEmoji = document.getElementById('result-emoji');
    const resStatus = document.getElementById('result-status');
    if (resEmoji) resEmoji.textContent = emoji;
    if (resStatus) {
        resStatus.textContent = mensajeEstado;
        resStatus.style.color = colorEstado;
    }

    if (quizContainer) quizContainer.classList.add('hidden');
    if (examHeader) examHeader.classList.add('hidden');
    if (resultsContainer) resultsContainer.classList.remove('hidden');

    if (scoreText) {
        scoreText.innerHTML = `
            <div class="score-details">
                <p style="font-size: 1.2rem; margin-bottom: 12px; color: #1e293b;">
                    Puntaje final: <strong style="color: ${colorEstado}; font-size: 1.4rem;">${correctas}</strong> de <strong>${preguntas.length}</strong> correctas.
                </p>
                <p style="color: #64748b; font-size: 0.95rem;">
                    Tiempo invertido: ${textoTiempo}
                </p>
            </div>
        `;
    }
}

// =========================================================================
// 4. INICIALIZACIÓN DE ESCUCHADORES (Asegura carga limpia del DOM)
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    listaExamenesElement = document.getElementById('lista-examenes');
    welcomeScreen = document.getElementById('welcome-screen');
    quizContainer = document.getElementById('quiz-container');
    resultsContainer = document.getElementById('results-container');
    examHeader = document.getElementById('exam-header');
    timerText = document.getElementById('timer-text');
    examTitle = document.getElementById('exam-title');
    btnStart = document.getElementById('btn-start');
    btnFinish = document.getElementById('btn-finish');
    btnRestart = document.getElementById('btn-restart');
    preguntasContainer = document.getElementById('preguntas-container');
    scoreText = document.getElementById('score-text');

    if (btnStart) btnStart.addEventListener('click', iniciarSimulacro);
    if (btnFinish) btnFinish.addEventListener('click', finalizarSimulacro);
    if (btnRestart) btnRestart.addEventListener('click', reiniciarApp);

    cargarMenuExamenes();
});