import { useState } from 'react';
import TextInputWithLabel from '@/shared/TextInputWithLabel';
import { TITLE_MAX_LENGTH, validateTodoTitle } from '@/utils/validation';
import { PlusIcon } from '@/shared/Icons.jsx';

function TodoForm({ onAddTodo, ref }) {
    const [workingTodoTitle, setWorkingTodoTitle] = useState('');
    const [error, setError] = useState('');

    const handleAddTodo = (event) => {
        event.preventDefault();

        const { value, error: validationError } = validateTodoTitle(workingTodoTitle);
        setError(validationError);
        if (validationError) {
            ref?.current?.focus();
            return;
        }
        onAddTodo(value);
        setWorkingTodoTitle('');
        ref?.current?.focus();
    };

    return (
        <form onSubmit={handleAddTodo} className='todo-add' noValidate>
            <div className='flex-1'>
                <TextInputWithLabel
                    elementId='todoTitle'
                    labelText='New todo'
                    hideLabel
                    placeholder='Add a new todo…'
                    ref={ref}
                    value={workingTodoTitle}
                    onChange={(e) => {
                        setWorkingTodoTitle(e.target.value);
                        setError('');
                    }}
                    error={error}
                    maxLength={TITLE_MAX_LENGTH}
                    autoComplete='off'
                />
            </div>
            <button type='submit' className='btn btn-primary'>
                <PlusIcon />
                <span className='sr-only sm:not-sr-only'>Add todo</span>
            </button>
        </form>
    )
}

export default TodoForm