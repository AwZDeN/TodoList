document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.todo__item-form');
    const completeBtn = document.querySelector(".do__complete-form");
    const createBtn = document.querySelector('.create__button');
    const cancelFormBtn = document.querySelector('.do__cancel-form');
    let editingId = null;
    cancelFormBtn.addEventListener('click', () => {
        form.classList.remove('show');
        resetForm();
    })
    function resetForm() {
        document.querySelector('.do__name-form').value = '';
        document.querySelector('.do__description-form').value = '';
        document.querySelector('.do__date-form').value = '';
        editingId = null;
        completeBtn.textContent = 'Confirm';
    }
    function deleteTask(id) {
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks = tasks.filter(task => task.id !== id);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        const taskElement = document.querySelector(`.todo__item[data-id="${id}"]`);
        if (taskElement) taskElement.remove();
    };
    function renderTask(task) {
        
        const todoItem = document.createElement('div')
            todoItem.classList.add('todo__item')
            todoItem.dataset.id = task.id;
            todoItem.insertAdjacentHTML('beforeend', `
                <div class="do__name">${task.name}</div>
                <div class="do__description">${task.description}</div>
                <div class="do__date">${task.date}</div>
                <div class="do__actions">
                    <div class="do__complete">Complete</div>
                    <div class="do__change">Change</div>
                    <div class="do__cancel">Cancel</div>
                </div>
                `);
               
            const container = document.querySelector('.container');
            container.insertBefore(todoItem, createBtn);

            const cancelBtn = todoItem.querySelector('.do__cancel');
            cancelBtn.addEventListener('click', function(e) {
            const id = Number(this.closest('.todo__item').dataset.id);
            deleteTask(id);
        });
            const changeBtn = todoItem.querySelector('.do__change')
            changeBtn.addEventListener('click', function() {
                const id = Number(this.closest('.todo__item').dataset.id);
                let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
                let taskEdit = tasks.find(task => task.id === id)
                if (!taskEdit) {
                    return
                };

                
                document.querySelector('.do__name-form').value = taskEdit.name;
                document.querySelector('.do__description-form').value = taskEdit.description;
                document.querySelector('.do__date-form').value = taskEdit.date;
                
                editingId = id;
                completeBtn.textContent = `Save`;
                form.classList.add('show');
            })
        const taskCompleteBtn = todoItem.querySelector('.do__complete')
        taskCompleteBtn.addEventListener('click', function() {
        const id = Number(this.closest('.todo__item').dataset.id);
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        const taskIndex = tasks.findIndex(t => t.id === id);
        if (taskIndex !== -1) {
            tasks[taskIndex].completed = !tasks[taskIndex].completed;
            localStorage.setItem('tasks', JSON.stringify(tasks));
            const taskElement = document.querySelector(`.todo__item[data-id="${id}"]`);
            taskElement.classList.toggle('completed');
            this.textContent = tasks[taskIndex].completed ? 'Recover' : 'Complete';
            this.classList.toggle('complete');
        }
});

        if (task.completed) {
            todoItem.classList.add('completed');
            const completeBtnInTask = todoItem.querySelector('.do__complete');
            completeBtnInTask.textContent = 'Recover';
            completeBtnInTask.classList.add('complete');
        }
    }   
    const todoItemCreated = document.querySelector('.todo__item');
    createBtn.addEventListener('click', () => {
        resetForm();
        form.classList.add('show');
    });
    completeBtn.addEventListener('click', () => {
        const nameInput = document.querySelector('.do__name-form');
        const descriptionInput = document.querySelector('.do__description-form');
        const dateInput = document.querySelector('.do__date-form');

        const name = nameInput.value.trim();
        const description = descriptionInput.value.trim();
        const date = dateInput.value.trim();
        const task = {
            id: Date.now(),
            name: name,
            description: description,
            date: date
        };
    
        form.classList.remove('show');
        
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
         if (editingId === null) {
            const newTask = {
                id: Date.now(),
                name,
                description,
                date
            };
            tasks.push(newTask);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            renderTask(newTask);
        } else {
            const index = tasks.findIndex(task => task.id === editingId);
            if (index !== -1) {
                tasks[index] = { ...tasks[index], name, description, date };
                localStorage.setItem('tasks', JSON.stringify(tasks));

                const taskElement = document.querySelector(`.todo__item[data-id="${editingId}"]`);
                if (taskElement) {
                    taskElement.querySelector('.do__name').textContent = name;
                    taskElement.querySelector('.do__description').textContent = description;
                    taskElement.querySelector('.do__date').textContent = date;
                };
            };
            editingId = null;
            completeBtn.textContent = 'Confirm';
        };
        
    });
    const savedTask = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTask.forEach((task) => renderTask(task));
});
