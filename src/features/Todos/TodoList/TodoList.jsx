import { useMemo } from 'react';
import TodoListItem from './TodoListItem'
import { CheckCircleIcon } from '@/shared/Icons.jsx';

function TodoList({ todoList, onUpdateTodo, onCompleteTodo, dataVersion, statusFilter }) {

  const filteredTodoList = useMemo(() => {
    let filteredTodos;
    switch (statusFilter) {
      case 'completed':
        filteredTodos = todoList.filter((todo) => todo.isCompleted);
        break;
      case 'active':
        filteredTodos = todoList.filter((todo) => !todo.isCompleted);
        break;
      case 'all':
      default:
        filteredTodos = todoList;
        break;
    }
    return {
      todos: filteredTodos,
      version: dataVersion
    }
  }, [todoList, dataVersion, statusFilter]);

  const getEmptyMessage = () => {
    switch (statusFilter) {
      case 'completed':
        return 'No completed todos yet. Complete some todos to see them here.';
      case 'active':
        return 'No active todos. Add a todo above to get started.';
      case 'all':
      default:
        return 'Add todo above to get started.';
    }
  };

  const { todos } = filteredTodoList;

  return (
    <>
      {todos.length === 0 ? (
        <div className='empty-state'>
          <span className='empty-state-icon'><CheckCircleIcon className='size-6' /></span>
          <p className='font-medium text-slate-700 dark:text-slate-200'>Nothing here</p>
          <p>{getEmptyMessage()}</p>
        </div>
      ) : (
        <ul className='todo-list' aria-label='Todos'>
          {todos.map(todo => <TodoListItem key={todo.id} todo={todo} onUpdateTodo={onUpdateTodo} onCompleteTodo={onCompleteTodo} />)}
        </ul>
      )}
      <p className='todo-footer' aria-live='polite'>
        Showing {todos.length} of {todoList.length} {todoList.length === 1 ? 'todo' : 'todos'}
      </p>
    </>
  )
}

export default TodoList