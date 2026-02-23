function TodoItem({ todo, onToggle, onEdit, onDelete }) {

    function formatDate(dateStr) {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    }

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div
                className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
                onClick={() => onToggle(todo)}
                role="checkbox"
                aria-checked={todo.completed}
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') onToggle(todo);
                }}
            />
            <div className="todo-content">
                <div className="todo-title">{todo.title}</div>
                {todo.description && (
                    <div className="todo-desc">{todo.description}</div>
                )}
                <div className="todo-date">{formatDate(todo.createdAt)}</div>
            </div>
            <div className="todo-actions">
                <button
                    className="btn-icon btn-edit"
                    onClick={() => onEdit(todo)}
                    title="Edit this todo"
                >
                    Edit
                </button>
                <button
                    className="btn-icon btn-delete"
                    onClick={() => onDelete(todo.id)}
                    title="Delete this todo"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TodoItem;
