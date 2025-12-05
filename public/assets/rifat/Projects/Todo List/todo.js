// Select DOM elements
const input = document.getElementById('todo-input');
const addButton = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Load tasks from local storage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to save tasks to local storage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to render tasks on the page
function renderTasks() {
  todoList.innerHTML = ''; // Clear existing tasks
  tasks.forEach((task, index) => {
    const listItem = document.createElement('li');
    listItem.innerHTML = `
      <span>${task}</span>
      <div class="actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Add event listener for editing a task
    listItem.querySelector('.edit-btn').addEventListener('click', () => {
      const newTask = prompt('Edit your task:', task);
      if (newTask !== null && newTask.trim() !== '') {
        tasks[index] = newTask.trim();
        saveTasks();
        renderTasks();
      }
    });

    // Add event listener for deleting a task
    listItem.querySelector('.delete-btn').addEventListener('click', () => {
      tasks.splice(index, 1); // Remove task from the array
      saveTasks();
      renderTasks();
    });

    todoList.appendChild(listItem);
  });
}

// Function to add a new task
function addTask() {
  const taskText = input.value.trim();
  if (taskText) {
    tasks.push(taskText); // Add task to the array
    saveTasks();
    renderTasks();
    input.value = ''; // Clear input field
  }
}

// Event listener for adding a task on button click
addButton.addEventListener('click', addTask);

// Event listener for adding a task on pressing Enter
input.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});

// Initial render of tasks on page load
renderTasks();



// script.js
const modal = document.getElementById('modal');
const modalBtn = document.getElementById('openModalBtn');
const closeBtn = document.getElementsByClassName('close')[0];

modalBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event)=> {
    if (event.target === modal)
 {
        modal.style.display = 'none';
    }
});