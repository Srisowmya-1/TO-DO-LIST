import { useState, useEffect } from 'react';
import { getAllTodos, createTodo, updateTodo, deleteTodo } from './api/todoApi';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import EditModal from './components/EditModal';

function App() {
    const [todos, setTodos] = useState([]);
    const [filter, setFilter] = useState('all');
    const [editingTodo, setEditingTodo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTodos();
    }, []);

    async function loadTodos() {
            try {
                setLoading(true);
                const data = await getAllTodos();
                setTodos(data);
            } catch (error) {
                console.error('Could not fetch todos:', error);
            } finally {
                setLoading(false);
            }
    }


    async function handleAdd(todoData) {
        try {
                const newTodo = await createTodo(todoData);
                setTodos((prev) => [newTodo, ...prev]);
        } catch (error) {
            console.error('Could not create todo:', error);
        }
    }

    async function handleToggle(todo) {
        try {
            const updated = await updateTodo(todo.id, {
                ...todo,
                completed: !todo.completed,
            });
            setTodos((prev) =>
                prev.map((t) => (t.id === updated.id ? updated : t))
            );
        } catch (error) {
             console.error('Could not toggle todo:', error);
        }
    }

    async function handleDelete(id) {
        try {
            await deleteTodo(id);
            setTodos((prev) => prev.filter((t) => t.id !== id));
        } catch (error) {
            console.error('Could not delete todo:', error);
        }
    }

    function handleEditOpen(todo) {
        setEditingTodo(todo);
    }

    async function handleEditSave(todoData) {
        try {
            const updated = await updateTodo(todoData.id, todoData);
            setTodos((prev) =>
                prev.map((t) => (t.id === updated.id ? updated : t))
            );
            setEditingTodo(null); 
        } catch (error) {
            console.error('Could not update todo:', error);
        }
    }

    return (
        <div className="app-container">
            <header className="app-header">
                <h1><span>Todo</span> App</h1>
                <p>Organize your day, one task at a time</p>
            </header>

            <TodoForm onAdd={handleAdd} />

            {loading ? (
                <div className="loading">Loading todos...</div>
            ) : (
                <TodoList
                    todos={todos}
                    filter={filter}
                    onFilterChange={setFilter}
                    onToggle={handleToggle}
                    onEdit={handleEditOpen}
                    onDelete={handleDelete}
                />
            )}

            {editingTodo && (
                <EditModal
                    todo={editingTodo}
                    onSave={handleEditSave}
                    onClose={() => setEditingTodo(null)}
                />
            )}
        </div>
    );
}

export default App;
