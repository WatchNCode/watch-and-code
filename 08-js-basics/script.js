console.log("أهلاً من JavaScript");

const skills = ["HTML", "CSS", "JavaScript"];
const list = document.querySelector("ul");

list.innerHTML = "";
for (const skill of skills) {
  const li = document.createElement("li");
  li.textContent = skill;
  list.appendChild(li);
}

const form = document.querySelector("form");
const nameInput = document.querySelector("#name");
const messageInput = document.querySelector("#message");
const reply = document.querySelector("#reply");
let count = 0;

function showReply(text, color) {
  reply.textContent = text;
  reply.style.color = color;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (name === "" || message === "") {
    showReply("اكتب اسمك ورسالتك الأول", "#c2410c");
    return;
  }

  count = count + 1;
  console.log("رسالة رقم " + count + " من " + name);
  showReply("شكراً يا " + name + "، رسالتك وصلت", "green");
  form.reset();
});
