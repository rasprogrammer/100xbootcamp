let draggedTodo = null;
let listTodo = [
  {
    id: 1,
    title: "Design Login Page",
    description: "Create UI and wireframe for login and signup screens",
    priority: "urgent",
    dueDate: "2024-07-31",
    updatedAt: "1 hr ago"
  },
  {
    id: 2,
    title: "Setup Project Structure",
    description: "Create folders for HTML, CSS, assets and icons",
    priority: "low",
    dueDate: "2024-07-31",
    updatedAt: "2 hrs ago"
  }
];

let inProgressTodo = [
  {
    id: 3,
    title: "Build Navbar",
    description: "Create responsive navbar with logo and menu",
    priority: "low",
    dueDate: "2024-07-31",
    updatedAt: "30 mins ago"
  },
  {
    id: 4,
    title: "Todo Card Component",
    description: "Design reusable todo card using CSS",
    priority: "medium",
    dueDate: "2024-07-31",
    updatedAt: "45 mins ago"
  }
];

let underReviewTodo = [
  {
    id: 5,
    title: "CSS Refactor",
    description: "Improve class naming using BEM methodology",
    priority: "low",
    dueDate: "2024-07-31",
    updatedAt: "10 mins ago"
  },
  {
    id: 6,
    title: "Responsive Testing",
    description: "Test layout on mobile and tablet devices",
    priority: "medium",
    dueDate: "2024-07-31",
    updatedAt: "20 mins ago"
  }
];

let underFinishedTodo = [
  {
    id: 7,
    title: "HTML Layout Completed",
    description: "Finished semantic HTML structure for board",
    priority: "low",
    dueDate: "2024-07-31",
    updatedAt: "1 day ago"
  },
  {
    id: 8,
    title: "Priority Badge Styling",
    description: "Added color styles for low, medium and urgent",
    priority: "medium",
    dueDate: "2024-07-31",
    updatedAt: "2 days ago"
  }
];

function generateTodo(todo) {
    return `<div class="todo" draggable="true">
                <div class="todo-title">${todo.title}</div>
                <div class="todo-body">${todo.description}</div>
                <div class="todo-footer">
                    <div class="badge">
                        <span class="priority priority-${todo.priority.toLowerCase()}">${todo.priority}</span>
                        <span class="badge-time"><i class="fa fa-clock-o"></i> ${todo.dueDate}</span>
                    </div>
                    <span class="badge-last-time">${todo.updatedAt}</span>
                </div>
            </div>`;
}

function generateTodoList(todoList) {
    let html = '';
    todoList.forEach(todo => {
        html += generateTodo(todo);
    });
    return html;
}

function loadListTodo() {
    document.getElementById('listTodo').innerHTML = generateTodoList(listTodo);
}

function loadInProgressTodo() {
    document.getElementById('inProgressTodo').innerHTML = generateTodoList(inProgressTodo);
}

function loadUnderReviewTodo() {
    document.getElementById('underReviewTodo').innerHTML = generateTodoList(underReviewTodo);
}

function loadFinishedTodo() {
    document.getElementById('finishedTodo').innerHTML = generateTodoList(underFinishedTodo);
}

loadListTodo();
loadInProgressTodo();
loadUnderReviewTodo();
loadFinishedTodo();


const todos = document.querySelectorAll('.todo');
todos.forEach(todo => {
    todo.addEventListener('dragstart', (e) => {
        draggedTodo = todo;
        todo.classList.add('dragging');
    });
   
})

const todoList = document.querySelectorAll('.todo-list');
todoList.forEach(list => {
    list.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    list.addEventListener('drop', (e) => {
        list.appendChild(draggedTodo);
    });
});

// const addTodoInList = document.getElementById('#addTodoInList');
// const addTodoInList = document.getElementById('#addTodoInList');
// const addTodoInList = document.getElementById('#addTodoInList');
const addTodoInList = document.getElementById('#addTodoInList');
addTodoInList.addEventListener('click', () => {
    
});