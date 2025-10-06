  // Selecting Elements
    const taskInput = document.getElementById('taskInput');
    const priorityInput = document.getElementById('priorityInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Load tasks from local storage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    renderTasks();

    // Add Task
    addTaskBtn.addEventListener('click', () => {
      const desc = taskInput.value.trim();
      const priority = priorityInput.value;

      if (desc === '') {
        alert('Please enter a task description!');
        return;
      }

      // Check if editing
      const editingTaskId = sessionStorage.getItem('editingTask');
      if (editingTaskId) {
        const index = tasks.findIndex(t => t.id === editingTaskId);
        if (index !== -1) {
          tasks[index].description = desc;
          tasks[index].priority = priority;
        }
        sessionStorage.removeItem('editingTask');
        addTaskBtn.textContent = 'Add';
      } else {
        const newTask = {
          id: Date.now().toString(),
          description: desc,
          priority: priority
        };
        tasks.push(newTask);
      }

      saveTasks();
      renderTasks();
      taskInput.value = '';
      priorityInput.value = 'Medium';
    });

    // Save tasks to local storage
    function saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Render tasks
    function renderTasks() {
      taskList.innerHTML = '';
      tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
          <div>
            <strong>${task.description}</strong>
            <div class="priority">Priority: ${task.priority}</div>
          </div>
          <div class="actions">
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
          </div>
        `;

        // DOM Traversal for edit/delete
        const editBtn = li.querySelector('.edit');
        const deleteBtn = li.querySelector('.delete');

        editBtn.addEventListener('click', () => editTask(task.id, li));
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        taskList.appendChild(li);
      });
    }

    // Edit Task
    function editTask(id, li) {
      const task = tasks.find(t => t.id === id);
      if (task) {
        taskInput.value = task.description;
        priorityInput.value = task.priority;
        addTaskBtn.textContent = 'Save';
        sessionStorage.setItem('editingTask', id);

        // Highlight currently editing
        [...taskList.children].forEach(item => item.style.background = '#f0f4f8');
        li.style.background = '#fff3cd';
      }
    }

    // Delete Task
    function deleteTask(id) {
      tasks = tasks.filter(t => t.id !== id);
      saveTasks();
      renderTasks();
    }