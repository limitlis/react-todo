import TextInputWithLabel from '@/shared/TextInputWithLabel';
import { isValidTodoTitle } from '@/utils/todoValidation';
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

    function handleUpdate(event) {
        if (!isEditing) return;
        event.preventDefault();
        if (!isValidTodoTitle(workingTitle)) return;
        const finalTitle = finishEdit();
        onUpdateTodo({ ...todo, title: finalTitle });
    }

    function handleEditKeyDown(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            cancelEdit();
        }
    }

    const titleId = `todo-title-${todo.id}`;

    return (
        <li
            className={`group todo-row ${todo.isCompleted ? 'is-completed' : ''}`}
            data-todo-id={todo.id}
        >
            {isEditing ? (
                <form onSubmit={handleUpdate} className='todo-edit-form'>
                    <TextInputWithLabel
                        elementId={`todo-edit-${todo.id}`}
                        labelText='Edit todo title'
                        hideLabel
                        value={workingTitle}
                        onChange={(event) => updateTitle(event.target.value)}
                        onKeyDown={handleEditKeyDown}
                        autoFocus
                    />
                    <div className='flex justify-end gap-2'>
                        <button type='button' className='btn btn-ghost btn-sm' onClick={cancelEdit}>Cancel</button>
                        <button
                            type='submit'
                            className='btn btn-primary btn-sm'
                            disabled={!isValidTodoTitle(workingTitle)}
                        >Save</button>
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
                    <span id={titleId} className='todo-title' onClick={startEditing} title={todo.title}>
                        {todo.title}
                    </span>
                    {!todo.isCompleted && (
                        <PriorityButton
                            priority={todo.priority}
                            subject={todo.title}
                            onChange={(priority) => onChangePriority(todo, priority)}
                        />
                    )}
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