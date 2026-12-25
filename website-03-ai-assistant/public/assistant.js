const form = document.querySelector("#assistant-form");
const reply = document.querySelector("#assistant-reply");
const source = document.querySelector("#assistant-source");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = new FormData(form).get("question");
  reply.textContent = "Looking that up…";
  source.textContent = "";
  const response = await fetch("/api/assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  const data = await response.json();
  reply.textContent = data.answer;
  source.replaceChildren();
  if (data.href) {
    const link = document.createElement("a");
    link.href = data.href;
    link.textContent = data.title || "Contact";
    source.append("Source: ", link);
  }
});
