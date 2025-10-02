let numeroSecreto = Math.floor(Math.random() * 11);
let tentativas = 0;

function verificarChute() {
  const input = document.getElementById("userInput");
  const mensagem = document.getElementById("mensagem");
  const tentativasTexto = document.getElementById("tentativas");

  const chute = parseInt(input.value);

  if (isNaN(chute) || chute < 0 || chute > 10) {
    mensagem.textContent = "Digite um número válido entre 0 e 10.";
    return;
  }

  tentativas++;

  if (chute === numeroSecreto) {
    mensagem.innerHTML = `Parabéns! Você adivinhou o número <strong>${numeroSecreto}</strong>.`;
    tentativasTexto.textContent = `Tentativas: ${tentativas}`;

   
    setTimeout(() => {
      numeroSecreto = Math.floor(Math.random() * 11);
      tentativas = 0;
      mensagem.textContent = "";
      tentativasTexto.textContent = "";
      input.value = "";
      input.disabled = false;
      input.focus();
    }, 6000);

  } else {
    mensagem.textContent = chute < numeroSecreto
    ? "🔼 Tente um número maior."
    : "🔽 Tente um número menor.";

    tentativasTexto.textContent = `Tentativas: ${tentativas}`;
    input.value = "";
    input.focus();
  }
}
