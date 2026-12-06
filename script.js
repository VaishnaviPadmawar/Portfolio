const messages = [
  "Thanks for visiting!",
  "Feel free to explore my projects.",
  "Have a great day!"
];

let messageIndex = 0;

const messageButton = document.querySelector("#message-button");
const message = document.querySelector("#message");

if (messageButton && message) {
  messageButton.addEventListener("click", () => {
    message.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
  });
}