// todoApi.js
// All the API calls to our Spring Boot backend go here.
// The base URL uses the Vite proxy so we don't have to worry about CORS in dev.

const API_URL = '/api/todos';

// fetch all todos — can optionally filter by completed status
export async function getAllTodos(completed) {
    let url = API_URL;
    if (completed !== undefined && completed !== null) {
        url += `?completed=${completed}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Failed to fetch todos');
    }
    return response.json();
}

// create a new todo
export async function createTodo(todo) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todo),
    });

    if (!response.ok) {
        // try to parse error message from backend
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to create todo');
    }
    return response.json();
}

// update a todo by its id
export async function updateTodo(id, todo) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todo),
    });

    if (!response.ok) {
        throw new Error('Failed to update todo');
    }
    return response.json();
}

// delete a todo by its id
export async function deleteTodo(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('Failed to delete todo');
    }
}
