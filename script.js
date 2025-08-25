let numeroSecreto;
let tentativasRestantes;
let palpites;

const inputPalpite = document.getElementById("palpite");
const btnEnviar = document.getElementById("btnEnviar");
const btnReiniciar = document.getElementById("btnReiniciar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");
const anteriores = document.getElementById("anteriores");

function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  tentativasRestantes = 10;
  palpites = [];

  inputPalpite.disabled = false;
  btnEnviar.disabled = false;
  btnReiniciar.style.display = "none";
  inputPalpite.value = "";
  inputPalpite.focus();

  exibirMensagem("Digite um número para começar...", "aviso");
  atualizarTentativas();
  atualizarPalpites();
}

function exibirMensagem(texto, tipo = "") {
  mensagem.textContent = texto;
  mensagem.className = "";
  if (tipo) mensagem.classList.add(tipo);
}

function atualizarTentativas() {
  tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
}

function atualizarPalpites() {
  anteriores.textContent = palpites.length > 0 
    ? `Palpites anteriores: ${palpites.join(", ")}`
    : "Palpites anteriores: Nenhum ainda.";
}

function verificarPalpite() {
  const palpite = Number(inputPalpite.value);

  if (!palpite || palpite < 1 || palpite > 100) {
    exibirMensagem("Digite um número válido entre 1 e 100!", "aviso");
    return;
  }

  palpites.push(palpite);

  if (palpite === numeroSecreto) {
    exibirMensagem(`Parabéns! Você acertou! O número era ${numeroSecreto}.`, "sucesso");
    encerrarJogo();
    return;
  }

  if (palpite < numeroSecreto) {
    exibirMensagem("O número secreto é maior!", "erro");
  } else {
    exibirMensagem("O número secreto é menor!", "erro");
  }

  tentativasRestantes--;
  atualizarTentativas();
  atualizarPalpites();

  if (tentativasRestantes <= 0) {
    exibirMensagem(`Fim de jogo! O número era ${numeroSecreto}.`, "erro");
    encerrarJogo();
  }

  inputPalpite.value = "";
  inputPalpite.focus();
}

function encerrarJogo() {
  inputPalpite.disabled = true;
  btnEnviar.disabled = true;
  btnReiniciar.style.display = "inline-block";
}

btnEnviar.addEventListener("click", () => verificarPalpite());
btnReiniciar.addEventListener("click", () => iniciarJogo());

inputPalpite.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    verificarPalpite();
  }
});

iniciarJogo();
