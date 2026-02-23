import TodoItem from './TodoItem';
function TodoList({ todos, filter, onFilterChange, onToggle, onEdit, onDelete }) {

    const filterOptions = [
        { key: 'all', label: 'All' },
        { key: 'active', label: 'Active' },
        { key: 'completed', label: 'Completed' },
    ];

    let filteredTodos = todos;
    if (filter === 'active') {
        filteredTodos = todos.filter((t) => !t.completed);
    } else if (filter === 'completed') {
        filteredTodos = todos.filter((t) => t.completed);
    }

    const remainingCount = todos.filter((t) => !t.completed).length;

    function getEmptyMessage() {
        if (filter === 'completed') return 'No completed tasks yet';
        if (filter === 'active') return 'All tasks completed!';
        return 'No todos yet. Add one above!';
    }

    return (
        <div>
            <div className="filter-tabs">
                {filterOptions.map((f) => (
                    <button
                        key={f.key}
                        className={`filter-tab ${filter === f.key ? 'active' : ''}`}
                        onClick={() => onFilterChange(f.key)}
                    >
                        {f.label}
                    </button>
                ))}
            </div>
            <div className="todo-count">
                {remainingCount} task{remainingCount !== 1 ? 's' : ''} remaining
            </div>
            <div className="todo-list">
                {filteredTodos.length === 0 ? (
                    <div className="empty-state">
                        <p>{getEmptyMessage()}</p>
                        {filter === 'all' && (
                            <p className="sub">Start by typing a task and clicking + Add</p>
                        )}
                    </div>
                ) : (
                    filteredTodos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onToggle={onToggle}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default TodoList;
