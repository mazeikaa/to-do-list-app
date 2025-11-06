var addTaskButton = document.getElementById('addTaskButton');
var taskInput = document.getElementById('taskInput');
var taskList = document.getElementById('taskList');
addTaskButton.addEventListener('click', function () {
    if (taskInput.value.trim() === '') {
        taskInput.classList.add('shake');
        setTimeout(function () { return taskInput.classList.remove('shake'); }, 300);
        return;
    }
    var newItem = document.createElement('li');
    var deleteButton = document.createElement('button');
    var checkbox = document.createElement('input');
    var spanEl = document.createElement('span');
    checkbox.type = 'checkbox';
    newItem.appendChild(checkbox);
    spanEl.textContent = taskInput.value;
    newItem.appendChild(spanEl);
    taskList.appendChild(newItem);
    // Creating the delete button
    deleteButton.textContent = 'x';
    newItem.appendChild(deleteButton);
    taskInput.value = '';
    // Adding logic for the checkbox
    checkbox.addEventListener('change', function () {
        if (checkbox.checked) {
            newItem.style.textDecoration = 'line-through';
        }
        else {
            newItem.style.textDecoration = 'none';
        }
    });
    // Adding logic to the deleteButton
    deleteButton.classList = 'deletButton';
    deleteButton.addEventListener('click', function () {
        newItem.remove();
    });
});
