let addTaskButton = document.getElementById('addTaskButton') as HTMLButtonElement;
let taskInput = document.getElementById('taskInput') as HTMLInputElement;
let taskList = document.getElementById('taskList') as HTMLUListElement;
let newItem = document.createElement('li');
let deleteButton = document.createElement('button') as HTMLButtonElement;


addTaskButton.addEventListener('click', () => {
let checkbox = document.createElement('input') as HTMLInputElement;
let spanEl = document.createElement('span') as HTMLSpanElement;checkbox.type = 'checkbox';
newItem.appendChild(checkbox);

spanEl.textContent = taskInput.value;
taskList.appendChild(spanEl);

// Creating the delete button
deleteButton.textContent = 'x';
newItem.appendChild(deleteButton);

taskInput.value = '';

// Adding logic for the checkbox
checkbox.addEventListener('change', () => {
if (checkbox.checked) {
    newItem.style.textDecoration = 'line-through';
} else {
    newItem.style.textDecoration = 'none';
}
})

// Adding logic to the deleteButton

deleteButton.addEventListener('click', () => {
    newItem.remove();
})
});