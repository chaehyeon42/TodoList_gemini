document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoTitleInput = document.getElementById('todo-title');
    const todoDescriptionInput = document.getElementById('todo-description');
    const todoList = document.getElementById('todo-list');

    // 로컬 스토리지에서 Todo 가져오기
    const getTodos = () => {
        const todos = localStorage.getItem('todos');
        return todos ? JSON.parse(todos) : [];
    };

    // 로컬 스토리지에 Todo 저장하기
    const saveTodos = (todos) => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    // Todo 렌더링
    const renderTodos = () => {
        const todos = getTodos();
        todoList.innerHTML = ''; // 목록 비우기

        if (todos.length === 0) {
            todoList.innerHTML = '<li>저장된 Todo가 없습니다.</li>';
            return;
        }
        
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.dataset.index = index; // li에 인덱스 저장

            // 상세 내용이 없으면 "상세 내용 없음"으로 표시
            const description = todo.description || '상세 내용 없음';

            li.innerHTML = `
                <div class="todo-header">
                    <span>${todo.title}</span>
                    <button class="delete-btn">삭제</button>
                </div>
                <div class="todo-description">
                    ${description.replace(/\n/g, '<br>')}
                </div>
            `;
            todoList.appendChild(li);
        });
    };

    // Todo 추가
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = todoTitleInput.value.trim();
        const description = todoDescriptionInput.value.trim();

        if (title) {
            const todos = getTodos();
            const newTodo = {
                title,
                description
            };
            todos.push(newTodo);
            saveTodos(todos);

            todoTitleInput.value = '';
            todoDescriptionInput.value = '';
            renderTodos();
        }
    });

    // Todo 삭제 및 상세내용 토글
    todoList.addEventListener('click', (e) => {
        const li = e.target.closest('li');
        if (!li) return;

        const index = li.dataset.index;

        // 삭제 버튼 클릭 시
        if (e.target.classList.contains('delete-btn')) {
            const todos = getTodos();
            todos.splice(index, 1);
            saveTodos(todos);
            renderTodos();
            return; // 삭제 후 추가 동작 방지
        }

        // 제목(header) 클릭 시
        if (e.target.closest('.todo-header')) {
            const descriptionDiv = li.querySelector('.todo-description');
            if (descriptionDiv) {
                descriptionDiv.classList.toggle('visible');
            }
        }
    });

    // 페이지 로드 시 Todo 렌더링
    renderTodos();
});
