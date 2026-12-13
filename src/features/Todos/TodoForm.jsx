import { useState } from 'react';
import TextInputWithLabel from '@/shared/TextInputWithLabel';
import { isValidTodoTitle } from '@/utils/todoValidation';
import { PlusIcon } from '@/shared/Icons.jsx';

function TodoForm({ onAddTodo, ref }) {
    const [workingTodoTitle, setWorkingTodoTitle] = useState('');

    const handleAddTodo = (event) => {
        event.preventDefault();

        if (isValidTodoTitle(workingTodoTitle)) {
            onAddTodo(workingTodoTitle);
            setWorkingTodoTitle('');
            ref?.current?.focus();
        }
    };

    return (
        <form onSubmit={handleAddTodo} className='todo-add'>
            <div className='flex-1'>
                <TextInputWithLabel
                    elementId='todoTitle'
                    labelText='New todo'
                    hideLabel
                    placeholder='Add a new todo…'
                    ref={ref}
                    value={workingTodoTitle}
                    onChange={(e) => setWorkingTodoTitle(e.target.value)}
                    autoComplete='off'
                />
            </div>
            <button type='submit' className='btn btn-primary' disabled={!isValidTodoTitle(workingTodoTitle)}>
                <PlusIcon />
                <span className='sr-only sm:not-sr-only'>Add todo</span>
            </button>
        </form>
    )
}

export default TodoForm