const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

let todos = JSON.parse(localStorage.getItem('myTodos')) || [];

renderTodos();

todoInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        const text = todoInput.value;
        if (text !== "") {
            addTodo(text);
            todoInput.value = "";
        }
    }
});

todoList.addEventListener('click', function(event) {
    const target = event.target;
    const li = target.closest('li');

    if (!li) return;

    const id = parseInt(li.getAttribute('data-id'));

    if (target.classList.contains('delete-btn')) {
        deleteTodo(id);
    }
    else if (target.tagName === 'SPAN') {
        toggleTodo(id);
    }
});

todoList.addEventListener('dblclick', function(event) {
    const target = event.target;
    if (target.tagName === 'SPAN') {
        const li = target.closest('li');
        const id = parseInt(li.getAttribute('data-id'));
        editTodo(id);
    }
});

todoList.addEventListener('keydown', function(event) {
    if (event.key === 'Delete') {
        const focusedElement = document.activeElement;
        
        if (focusedElement.tagName === 'LI') {
            const id = parseInt(focusedElement.getAttribute('data-id'));
            deleteTodo(id);
        }
    }
});

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach(function(todo) {
        const li = document.createElement('li');
        
        if (todo.completed) {
            li.classList.add('completed');
        }

        li.setAttribute('data-id', todo.id);
        li.setAttribute('tabindex', '0'); 

        li.innerHTML = `
            <span>${todo.text}</span>
            <button class="delete-btn">X</button>
        `;

        todoList.appendChild(li);
    });
}

function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todos.push(newTodo);
    saveAndRender();
}

function deleteTodo(id) {
    todos = todos.filter(function(todo) {
        return todo.id !== id;
    });
    saveAndRender();
}

function toggleTodo(id) {
    const todo = todos.find(function(t) {
        return t.id === id;
    });
    
    if (todo) {
        todo.completed = !todo.completed;
        saveAndRender();
    }
}

function editTodo(id) {
    const todo = todos.find(function(t) {
        return t.id === id;
    });

    if (todo) {
        const newText = prompt("Update your task:", todo.text);
        if (newText !== null && newText.trim() !== "") {
            todo.text = newText;
            saveAndRender();
        }
    }
}

function saveAndRender() {
    localStorage.setItem('myTodos', JSON.stringify(todos));
    renderTodos();
}