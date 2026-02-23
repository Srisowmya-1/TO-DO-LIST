import { useState } from 'react';

function TodoForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (!title.trim()) return;

        onAdd({
            title: title.trim(),
            description: description.trim(),
        });

        setTitle('');
        setDescription('');
    }

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <div className="form-row">
                <input
                    type="text"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <button type="submit" className="btn-add">
                    + Add
                </button>
            </div>
            <div className="form-row">
                <input
                    type="text"
                    placeholder="Add a description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>
        </form>
    );
}

export default TodoForm;
