document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskButton = document.getElementById('addTaskButton');
    const taskList = document.getElementById('taskList');

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim();

        // Check if the input is not empty
        if (taskText === "") {
            alert("Kripya koi kaam likhein!");
            return;
        }

        // 1. Create the list item (<li>) for the new task
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${taskText}</span>
            <button class="delete-btn">Delete</button>
        `;

        // 2. Add functionality to mark task as complete (toggle)
        listItem.querySelector('span').addEventListener('click', function() {
            listItem.classList.toggle('completed');
        });

        // 3. Add functionality to delete the task
        listItem.querySelector('.delete-btn').addEventListener('click', function() {
            taskList.removeChild(listItem);
        });

        // 4. Add the new task to the main list
        taskList.appendChild(listItem);

        // 5. Clear the input field
        taskInput.value = '';
    }

    // Event listener for the 'Add Task' button
    addTaskButton.addEventListener('click', addTask);

    // Event listener to allow adding task by pressing 'Enter' key
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});