// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get references to the necessary HTML elements
    const taskInput = document.getElementById('task-input');
    const addButton = document.getElementById('add-button');
    const taskList = document.getElementById('task-list');

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim(); // Get text and remove whitespace

        // Check if the input is empty
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        // 1. Create the list item (li)
        const listItem = document.createElement('li');

        // 2. Create the span for the task text
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;

        // 3. Create the delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-btn';

        // Add event listener to the delete button
        deleteButton.addEventListener('click', (event) => {
            event.stopPropagation(); // Prevents the li click event from firing
            taskList.removeChild(listItem);
        });

        // Add event listener to the list item to mark as completed
        listItem.addEventListener('click', () => {
            listItem.classList.toggle('completed');
        });

        // 4. Append the span and delete button to the list item
        listItem.appendChild(taskSpan);
        listItem.appendChild(deleteButton);

        // 5. Append the list item to the task list (ul)
        taskList.appendChild(listItem);

        // Clear the input field after adding the task
        taskInput.value = '';
    }

    // Event listener for the "Add" button
    addButton.addEventListener('click', addTask);

    // Event listener for the "Enter" key in the input field
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

});