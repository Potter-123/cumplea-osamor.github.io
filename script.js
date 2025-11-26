const box = document.getElementById("giftBox");
const msg = document.getElementById("message");
const photos = document.getElementById("photos");
const heartsContainer = document.getElementById("heartsContainer");
const music = document.getElementById("music");
let opened = false;

// Click a la caja
box.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    // Quitar caja
    const img = box.querySelector(".box-img");
    img.style.transform = "scale(0)";
    img.style.opacity = "0";

    // Música
    music.play();

    // Mostrar mensaje
    setTimeout(() => {
        msg.classList.remove("hidden");
        msg.style.opacity = "1";

        // Mostrar fotos
        setTimeout(() => {
            photos.classList.remove("hidden");
            photos.style.opacity = "1";
        }, 700);

    }, 900);

    // Confetti
    lanzarConfetti();

    // Corazones infinitos
    setInterval(crearCorazon, 300);
});

// Corazones
function crearCorazon() {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.classList.add("heart");

    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.animation = "subir 4s linear";
    
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}

// Animación de corazones
const style = document.createElement("style");
style.innerHTML = `
@keyframes subir {
    0% { transform: translateY(100vh); opacity: 1; }
    100% { transform: translateY(-10vh); opacity: 0; }
}
`;
document.head.appendChild(style);

// Confetti
function lanzarConfetti() {
    for (let i = 0; i < 150; i++) {
        const conf = document.createElement("div");
        conf.classList.add("conf");
        conf.style.position = "absolute";
        conf.style.width = "8px";
        conf.style.height = "8px";
        conf.style.background = randomColor();
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.top = "-10px";
        conf.style.opacity = 0.9;
        conf.style.animation = `caer ${2 + Math.random()*3}s linear`;

        document.getElementById("confetti").appendChild(conf);

        setTimeout(() => conf.remove(), 5000);
    }

    const confettiStyle = document.createElement("style");
    confettiStyle.innerHTML = `
    @keyframes caer {
        0% { transform: translateY(0); }
        100% { transform: translateY(110vh); }
    }
    `;
    document.head.appendChild(confettiStyle);
}

function randomColor() {
    const colores = ["#ff4d6d", "#ffccd5", "#ff8fa3", "#ffc2d1", "#ff5d8f", "#ffa3b5"];
    return colores[Math.floor(Math.random() * colores.length)];
}
