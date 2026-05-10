let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

function save() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    if (!text) return;

    todos.push({ id: Date.now(), text, done: false });
    input.value = '';
    save();
    render();
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) todo.done = !todo.done;
    save();
    render();
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    save();
    render();
}

function clearDone() {
    todos = todos.filter(t => !t.done);
    save();
    render();
}

function setFilter(filter, btn) {
    currentFilter = filter;
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}

function render() {
    const list = document.getElementById('todoList');
    const emptyMsg = document.getElementById('emptyMsg');
    const countInfo = document.getElementById('countInfo');

    let filtered = todos;
    if (currentFilter === 'active') filtered = todos.filter(t => !t.done);
    if (currentFilter === 'done') filtered = todos.filter(t => t.done);

    list.innerHTML = '';

    if (filtered.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
        filtered.forEach(todo => {
            const li = document.createElement('li');
            li.innerHTML = `
        <input type="checkbox" ${todo.done ? 'checked' : ''} onchange="toggleTodo(${todo.id})" />
        <span class="${todo.done ? 'done' : ''}">${escapeHtml(todo.text)}</span>
        <button class="delete-btn" onclick="deleteTodo(${todo.id})" title="Hapus">🗑</button>
      `;
            list.appendChild(li);
        });
    }

    const remaining = todos.filter(t => !t.done).length;
    countInfo.textContent = `${remaining} tugas tersisa`;

    // Update hero stats
    const doneCount = todos.filter(t => t.done).length;
    const activeCount = todos.filter(t => !t.done).length;
    const totalCount = todos.length;
    const elDone = document.getElementById('statDone');
    const elActive = document.getElementById('statActive');
    const elTotal = document.getElementById('statTotal');
    if (elDone) elDone.textContent = doneCount;
    if (elActive) elActive.textContent = activeCount;
    if (elTotal) elTotal.textContent = totalCount;
}

// Tambah dengan Enter
document.getElementById('todoInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') addTodo();
});

render();
