import { useState } from 'react';
import TextInputWithLabel from '@/shared/TextInputWithLabel';
import { TITLE_MAX_LENGTH, validateTodoTitle } from '@/utils/validation';
import { useEditableTitle } from '@/hooks/useEditableTitle';
import PriorityButton from '@/shared/PriorityButton.jsx';
import { PencilIcon } from '@/shared/Icons.jsx';

function TodoListItem({ todo, onUpdateTodo, onCompleteTodo, onChangePriority }) {
    const {
        isEditing,
        workingTitle,
        startEditing,
        cancelEdit,
        updateTitle,
        finishEdit
    } = useEditableTitle(todo.title);

    const [editError, setEditError] = useState('');

    function handleUpdate(event) {
        if (!isEditing) return;
        event.preventDefault();
        const { value, error } = validateTodoTitle(workingTitle);
        setEditError(error);
        if (error) return;
        finishEdit();
        onUpdateTodo({ ...todo, title: value });
    }

    function handleCancel() {
        setEditError('');
        cancelEdit();
    }

    function handleEditKeyDown(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            handleCancel();
        }
    }

    const titleId = `todo-title-${todo.id}`;

    return (
        <li
            className={`group todo-row ${todo.isCompleted ? 'is-completed' : ''}`}
            data-todo-id={todo.id}
        >
            {isEditing ? (
                <form onSubmit={handleUpdate} className='todo-edit-form' noValidate>
                    <div className='min-w-0 flex-1'>
                        <TextInputWithLabel
                            elementId={`todo-edit-${todo.id}`}
                            labelText='Edit todo title'
                            hideLabel
                            value={workingTitle}
                            onChange={(event) => {
                                updateTitle(event.target.value);
                                setEditError('');
                            }}
                            onKeyDown={handleEditKeyDown}
                            error={editError}
                            maxLength={TITLE_MAX_LENGTH}
                            autoFocus
                        />
                    </div>
                    <div className='flex justify-end gap-2'>
                        <button type='button' className='btn btn-ghost btn-sm' onClick={handleCancel}>Cancel</button>
                        <button type='submit' className='btn btn-primary btn-sm'>Save</button>
                    </div>
                </form>
            ) : (
                <>
                    <input
                        type='checkbox'
                        className='checkbox'
                        id={`checkbox${todo.id}`}
                        aria-labelledby={titleId}
                        checked={todo.isCompleted}
                        onChange={() => onCompleteTodo(todo.id)}
                    />
                    <PriorityButton
                        priority={todo.priority}
                        subject={todo.title}
                        onChange={(priority) => onChangePriority(todo, priority)}
                        disabled={todo.isCompleted}
                        className='-mx-1.5'
                    />
                    <span id={titleId} className='todo-title' onClick={startEditing} title={todo.title}>
                        {todo.title}
                    </span>
                    <div className='todo-row-actions'>
                        <button
                            type='button'
                            className='icon-btn'
                            aria-label={`Edit "${todo.title}"`}
                            onClick={startEditing}
                        >
                            <PencilIcon />
                        </button>
                    </div>
                </>
            )}
        </li>
    )
}

export default TodoListItem