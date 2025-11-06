let addTaskButton = document.getElementById('addTaskButton') as HTMLButtonElement;
let taskInput = document.getElementById('taskInput') as HTMLInputElement;
let taskList = document.getElementById('taskList') as HTMLUListElement;

addTaskButton.addEventListener('click', () => {
    if (taskInput.value.trim() === '') {
        taskInput.classList.add('shake');
        setTimeout(() => taskInput.classList.remove('shake'), 300);
        return;
}

let newItem = document.createElement('li');
let deleteButton = document.createElement('button') as HTMLButtonElement;
let checkbox = document.createElement('input') as HTMLInputElement;
let spanEl = document.createElement('span') as HTMLSpanElement;

checkbox.type = 'checkbox';
newItem.appendChild(checkbox);

// Adding a span for text
spanEl.textContent = taskInput.value;
newItem.appendChild(spanEl);
taskList.appendChild(newItem);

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
deleteButton.classList = 'deletButton';
deleteButton.addEventListener('click', () => {
    newItem.remove();
})
});