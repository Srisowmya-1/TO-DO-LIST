import { useState, useEffect } from 'react';


function EditModal({ todo, onSave, onClose }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (todo) {
            setTitle(todo.title || '');
            setDescription(todo.description || '');
        }
    }, [todo]);

    function handleSubmit(e) {
        e.preventDefault();
        if (!title.trim()) return;

        onSave({
            ...todo,
            title: title.trim(),
            description: description.trim(),
        });
    }

    if (!todo) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>Edit Todo</h2>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="edit-title">Title</label>
                    <input
                        id="edit-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <label htmlFor="edit-desc">Description</label>
                    <textarea
                        id="edit-desc"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Optional description..."
                    />

                    <div className="modal-actions">
                        <button type="button" className="btn-cancel" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-save">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditModal;
