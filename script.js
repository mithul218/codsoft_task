const addTaskBtn = document.getElementById('add-task');
const taskNameInput = document.getElementById('task-name');
const taskContainer = document.getElementById('task-container');

addTaskBtn.addEventListener('click', () => {
  const taskName = taskNameInput.value.trim();
  if (taskName === '') return;

  const taskDiv = document.createElement('div');
  taskDiv.classList.add('task');
  taskDiv.innerHTML = `
    <span>${taskName}</span>
    <button class="complete-btn">✔</button>
    <button class="delete-btn">✖</button>
  `;

  taskContainer.appendChild(taskDiv);
  taskNameInput.value = '';

  taskDiv.querySelector('.complete-btn').addEventListener('click', () => {
    taskDiv.classList.toggle('completed');
  });

  taskDiv.querySelector('.delete-btn').addEventListener('click', () => {
    taskDiv.remove();
  });
});
