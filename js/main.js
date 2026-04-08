/* CLASE PRINCIPAL: RouletteWidget
 * Diseñada para ser fácilmente refactorizable a una clase Component de OWL.
 */
class RouletteWidget {
  constructor() {
    // Referencias del DOM
    this.canvas = document.getElementById("rouletteCanvas");
    this.ctx = this.canvas.getContext("2d");
    this.btnAction = document.getElementById("btnAction"); // Botón original "Girar"
    this.btnReplay = document.getElementById("btnReplay"); // Nuevo botón "Volver a Jugar"
    this.wheelWrapper = document.getElementById("wheelWrapper");
    this.resultCard = document.getElementById("resultCard");
    this.resultArea = document.getElementById("resultArea");
    this.resultTitle = document.getElementById("resultTitle");
    this.resultChallenge = document.getElementById("resultChallenge");
    this.resultHint = document.getElementById("resultHint");
    this.overlay = document.getElementById("overlay"); // Referencia al overlay
    this.timerDisplay = document.getElementById("timerDisplay"); // Referencia al temporizador

    // Referencias y estado del contador
    this.spinCountDisplay = document.getElementById("spinCountValue");
    // Leemos el valor del navegador. Si es null, arranca en 0.
    this.spinCount = parseInt(localStorage.getItem("scaleup_spin_count")) || 0;

    /* * 🛠️ NOTA PARA EL ADMINISTRADOR / DESARROLLADOR:
     * Para reiniciar este contador manualmente a 0, abre las herramientas
     * de desarrollador de tu navegador (F12 o Clic Derecho > Inspeccionar),
     * ve a la pestaña "Consola" (Console), escribe el siguiente comando
     * y presiona Enter:
     * * localStorage.setItem("scaleup_spin_count", 0);
     * * Luego, simplemente recarga la página.
     */

    // Estado
    this.isSpinning = false;
    this.currentRotation = 0; // Grados acumulados totales
    this.timerInterval = null;
    this.timeLeft = 180; // 3 minutos en segundos

    this.init();
  }

  init() {
    this.updateSpinCounterUI(); // Pintar el contador apenas carga la página
    this.drawWheel();
    this.bindEvents();
  }

  // Función dedicada a actualizar el DOM del contador
  updateSpinCounterUI() {
    if (this.spinCountDisplay) {
      this.spinCountDisplay.innerText = this.spinCount;
    }
  }

  bindEvents() {
    // Evento de click en el botón principal para "Girar"
    this.btnAction.addEventListener("click", () => {
      if (this.isSpinning) return;
      this.spin();
    });

    // Evento de click para el nuevo botón "Volver a Jugar" del modal
    this.btnReplay.addEventListener("click", () => {
      this.reset();
    });

    // Detectar cuándo termina la animación de CSS
    this.canvas.addEventListener("transitionend", () => {
      this.onSpinEnd();
    });

    // NUEVO CÓDIGO: Actualizar el reloj de golpe al volver a la pestaña
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && this.timerInterval) {
        this.updateTimerDisplay();
      }
    });
  }

  drawWheel() {
    const centerX = this.canvas.width / 2;
    const centerY = this.canvas.height / 2;
    const radius = centerX - 10; // Margen para la sombra

    const sliceAngle = (2 * Math.PI) / SECTIONS.length;

    // Limpiar canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    SECTIONS.forEach((section, index) => {
      const startAngle = index * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      // Dibujar el trozo de pizza (Slice)
      this.ctx.beginPath();
      this.ctx.moveTo(centerX, centerY);
      this.ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      this.ctx.closePath();
      this.ctx.fillStyle = section.color;
      this.ctx.fill();

      // Dibujar borde separador interno en gris claro
      this.ctx.lineWidth = 2;
      this.ctx.strokeStyle = "#dee2e6"; // Gris claro de Bootstrap
      this.ctx.stroke();

      // Añadir Texto usando la propiedad shortName para que quepa en el Canvas
      this.ctx.save();
      this.ctx.translate(centerX, centerY);
      // Rotar al centro del slice
      this.ctx.rotate(startAngle + sliceAngle / 2);

      this.ctx.textAlign = "right";
      this.ctx.fillStyle = section.textColor;
      // NUEVO: Usamos la fuente Caveat para los nombres en la ruleta
      this.ctx.font = "bold 24px 'Inter', 'Open Sans', sans-serif";
      // Dibujar texto cerca del borde exterior
      this.ctx.fillText(section.shortName, radius - 20, 6);

      this.ctx.restore();
    });

    // Dibujar el borde exterior de la ruleta completo en gris oscuro
    // Esto previene que las rebanadas blancas se mezclen con el fondo web.
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    this.ctx.lineWidth = 4;
    this.ctx.strokeStyle = "#adb5bd"; // Gris un poco más oscuro para enmarcar
    this.ctx.stroke();
  }

  spin() {
    this.isSpinning = true;
    this.btnAction.disabled = true;
    this.btnAction.innerText = "Girando...";
    // Quitar la sombra durante la animación para no distraer visualmente
    this.btnAction.classList.remove("shadow");

    // Aumentar el contador, guardarlo y actualizar la pantalla
    this.spinCount++;
    localStorage.setItem("scaleup_spin_count", this.spinCount);
    this.updateSpinCounterUI();

    // Lógica del giro:
    // Añadimos entre 5 y 10 vueltas completas (360 * random)
    // Más un ángulo aleatorio extra para caer en cualquier posición.
    const spins = Math.floor(Math.random() * 5) + 5;
    const randomDegree = Math.floor(Math.random() * 360);

    // Acumulamos la rotación para no reiniciar la animación hacia atrás
    this.currentRotation += spins * 360 + randomDegree;

    // Aplicar rotación vía CSS (Hardware Accelerated)
    this.canvas.style.transform = `rotate(${this.currentRotation}deg)`;
  }

  onSpinEnd() {
    this.isSpinning = false;

    // Ocultar el botón izquierdo original sin romper el layout
    this.btnAction.style.visibility = "hidden";

    // ¿En qué sección cayó?
    // El canvas por defecto empieza su ángulo 0 en la derecha (3 en punto).
    // Nuestro puntero está arriba (12 en punto, que equivale a 270 grados o -90 grados).
    // Matemáticas para calcular el slice ganador considerando la rotación:

    const normalizedRotation = this.currentRotation % 360;

    // Como el puntero está a 270 grados absolutos del canvas original,
    // debemos restar la rotación al offset del puntero.
    let winningAngle = (270 - normalizedRotation + 360) % 360;

    const sliceDegree = 360 / SECTIONS.length;
    const winningIndex = Math.floor(winningAngle / sliceDegree);
    const winningSection = SECTIONS[winningIndex];

    // Pasamos el objeto completo, no solo el nombre, para acceder al color
    this.showChallenge(winningSection);
  }

  showChallenge(section) {
    // Seleccionar un reto aleatorio de esta sección
    const areaChallenges = CHALLENGES[section.name];
    const randomChallenge =
      areaChallenges[Math.floor(Math.random() * areaChallenges.length)];

    // Actualizar DOM con la nueva estructura
    this.resultArea.innerText = section.name;
    // Forzamos el color de fondo usando setProperty e "important" para evitar bloqueos de Bootstrap
    this.resultArea.style.setProperty(
      "background-color",
      section.color,
      "important",
    );

    this.resultTitle.innerText = randomChallenge.title;
    this.resultChallenge.innerText = randomChallenge.description;
    this.resultHint.innerText = randomChallenge.hint;

    // Mostrar Overlay (que contiene la tarjeta y el nuevo botón de Replay apilados verticalmente)
    this.overlay.style.display = "flex";

    // Iniciar Temporizador
    this.startTimer();
  }

  startTimer() {
    clearInterval(this.timerInterval);

    // NUEVA LÓGICA: Calculamos el Timestamp exacto en el que terminará el reto
    // Date.now() nos da la hora actual en milisegundos. Le sumamos 3 minutos (180,000 ms).
    this.endTime = Date.now() + 180 * 1000;

    this.updateTimerDisplay(); // Refrescar pantalla inmediatamente

    this.timerInterval = setInterval(() => {
      this.updateTimerDisplay();
    }, 1000);
  }

  updateTimerDisplay() {
    if (!this.endTime) return;

    // Calculamos cuántos milisegundos faltan comparando el futuro con el presente
    const timeLeftMs = this.endTime - Date.now();

    // Si el tiempo ya se acabó o es negativo
    if (timeLeftMs <= 0) {
      clearInterval(this.timerInterval);
      this.timerDisplay.innerText = "00:00";
      return;
    }

    // Convertir los milisegundos restantes a minutos y segundos
    const totalSecondsLeft = Math.floor(timeLeftMs / 1000);
    const minutes = Math.floor(totalSecondsLeft / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (totalSecondsLeft % 60).toString().padStart(2, "0");

    this.timerDisplay.innerText = `${minutes}:${seconds}`;
  }

  reset() {
    this.overlay.style.display = "none";
    clearInterval(this.timerInterval); // Detener el reloj
    this.endTime = null; // NUEVO CÓDIGO: Limpiamos la hora de finalización

    // Restaurar el botón original "Girar Ruleta" en la columna izquierda
    this.btnAction.style.visibility = "visible";
    this.btnAction.disabled = false;
    this.btnAction.innerText = "Girar Ruleta";
    this.btnAction.classList.add("shadow");
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  new RouletteWidget();
});
