let input = "";
const PASSWORD = "1402"; // 🔐 AQUÍ CAMBIA TU CONTRASEÑA

function addNumber(num) {
  if (input.length < 4) {
    input += num;
    updateDisplay();
  }
}

function updateDisplay() {
  document.getElementById("display").textContent =
    "•".repeat(input.length);
}

function clearCode() {
  input = "";
  updateDisplay();
  document.getElementById("error").textContent = "";
}

function checkCode() {
  if (input === PASSWORD) {
    window.location.href = "te-amo.html";

  } else {
    document.getElementById("error").textContent =
      "Contraseña incorrecta 💔";
    clearCode();
  }
}
