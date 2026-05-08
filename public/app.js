async function askAI() {
  const input = document.getElementById("questionInput");
  const chatBox = document.getElementById("chatBox");

  const question = input.value.trim();

  if (!question) return;

  chatBox.innerHTML += `<div class="user-msg">${question}</div>`;
  input.value = "";

  const response = await fetch("/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question })
  });

  const data = await response.json();

  chatBox.innerHTML += `<div class="bot-msg">${data.answer}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

document.getElementById("questionInput").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    askAI();
  }
});