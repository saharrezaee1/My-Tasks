const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", addTask);

function addTask() {
  if (input.value.trim() === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    <div class="task-left">
      <input type="checkbox">
      <span>${input.value}</span>
    </div>
    <span class="delete">🗑️</span>
  `;

  li.querySelector(".delete").onclick = () => li.remove();

  list.appendChild(li);
  input.value = "";
}
