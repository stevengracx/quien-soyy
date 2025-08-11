// Contraseña (cámbiala)
const PASSWORD = "1234";

function checkPassword() {
    const input = document.getElementById("password-input").value;
    const errorMsg = document.getElementById("error-message");
    
    if (input === PASSWORD) {
        document.getElementById("password-screen").style.display = "none";
        document.getElementById("content").style.display = "block";
        startBackgroundMusic();
        generateQR();
    } else {
        errorMsg.textContent = "❌ Contraseña incorrecta. Prueba con '1234'";
    }
}

function generateQR() {
    const qrDiv = document.getElementById("qr-code");
    const currentUrl = window.location.href;
    qrDiv.innerHTML = "";
    new QRCode(qrDiv, {
        text: currentUrl,
        width: 150,
        height: 150,
        colorDark: "#ff6b6b",
    });
}

function startBackgroundMusic() {
    const music = document.getElementById("bg-music");
    // Reproduce la música al hacer clic en cualquier parte
    document.body.addEventListener("click", () => {
        music.play().catch(e => console.log("Click para activar audio"));
    }, { once: true });
}

// Tecla Enter para la contraseña
document.getElementById("password-input").addEventListener("keyup", (e) => {
    if (e.key === "Enter") checkPassword();
});