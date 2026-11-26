const loveButton = document.querySelector("#loveButton");
const surprise = document.querySelector("#surprise");
const messages = [
  "Min, às vezes eu lembro de 23 de agosto e penso: ainda bem que a gente se conheceu melhor naquele dia. Você foi chegando pertinho, e hoje é difícil imaginar meus dias sem o seu jeitinho. Gosto muito, muito de você. ♥",
  "O dia 20 de janeiro sempre vai ter um espacinho especial pra mim: foi quando a gente começou a namorar. Fico feliz demais de poder chamar você de minha namorada e dividir meus dias com você. ♥",
  "E se você estiver lendo isso, deixa eu te lembrar: eu te amo, Min. Amo seu jeitinho, adoro nossas conversas e gosto até de sentir saudade quando você não tá por perto. Obrigado por ser você e por estar comigo. Um beijo bem apertado! ♥"
];
let messageIndex = 0;

loveButton.addEventListener("click", () => {
  surprise.textContent = messages[messageIndex];
  surprise.hidden = false;
  messageIndex += 1;

  if (messageIndex < messages.length) {
    loveButton.textContent = "Tem mais uma coisa... ♥";
  } else {
    loveButton.textContent = "Ler minha cartinha de novo ♥";
    messageIndex = 0;
  }

  const buttonPosition = loveButton.getBoundingClientRect();
  for (let i = 0; i < 5; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "♥";
    heart.setAttribute("aria-hidden", "true");
    heart.style.left = `${buttonPosition.left + buttonPosition.width / 2 + (Math.random() - 0.5) * 90}px`;
    heart.style.top = `${buttonPosition.top}px`;
    heart.style.fontSize = `${13 + Math.random() * 13}px`;
    heart.style.animationDelay = `${i * 0.08}s`;
    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }
});