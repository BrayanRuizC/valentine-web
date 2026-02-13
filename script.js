document.addEventListener("DOMContentLoaded", () => {
  console.log("JS cargado");

  // Parámetros dinámicos de la URL
  const params = new URLSearchParams(window.location.search);
  const from = params.get("from") || "Alguien especial";
  const to = params.get("to") || "Tú";

  // Elementos HTML
  const intro = document.getElementById("intro");
  const startBtn = document.getElementById("startBtn");
  const letterContainer = document.getElementById("letterContainer");
  const letter = document.getElementById("letter");
  const questionText = document.getElementById("questionText");
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const finalScreen = document.getElementById("finalScreen");
  const finalMessage = document.getElementById("finalMessage");
  const music = document.getElementById("music");

  // Texto de la pregunta
  questionText.innerText = `${to}, ¿quieres ser mi Valentine? 💖`;

  // Botón ABRIR
  startBtn.addEventListener("click", () => {
    console.log("Botón Abrir presionado");
    intro.style.display = "none";
    letterContainer.classList.remove("hidden");

    // Reproducir música si es posible
    if (music) {
      music.play().catch(() => {});
    }
  });

  // Abrir carta (animación 3D)
  document.querySelector(".letter-front").addEventListener("click", () => {
    letter.classList.add("open");
  });

  // Botón NO que huye
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);
    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  });

  // Botón SÍ con pantalla final y confetti
  yesBtn.addEventListener("click", () => {
    letterContainer.style.display = "none";
    finalScreen.classList.remove("hidden");

    // Texto romántico mejorado en párrafos
    finalMessage.innerHTML = `
      <p>Andrea, lamento ser un poco tonto a veces,</p>
      <p>pero es que mi amor por ti es tan inmenso que cualquier cosa que nos duele se siente aún más.</p>
      <p>Aun así, te prometo con todo mi corazón hacerte la mujer más feliz del mundo, hoy y siempre. 💞</p>
      <p>Con todo mi amor, ${from}</p>
    `;

    // Confetti animado por 5 segundos
    if (typeof confetti === "function") {
      const duration = 5 * 1000;
      const end = Date.now() + duration;

      (function frame() {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
  });
});
