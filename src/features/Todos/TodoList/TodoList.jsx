import { useMemo } from 'react';
import TodoListItem from './TodoListItem'
import { CheckCircleIcon } from '@/shared/Icons.jsx';
import { priorityRank } from '@/utils/priority.js';

// A todo that is still being saved has no createdAt yet, so it counts as newest.
function newestFirst(a, b) {
  if (!a.createdAt) return b.createdAt ? -1 : 0;
  if (!b.createdAt) return 1;
  return b.createdAt.localeCompare(a.createdAt);
}

function TodoList({ todoList, onUpdateTodo, onCompleteTodo, onChangePriority, dataVersion, statusFilter, sortBy, sortDirection }) {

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
    if (sortBy === 'priority') {
      const direction = sortDirection === 'asc' ? 1 : -1;
      // Same priority: newest first.
      filteredTodos = [...filteredTodos].sort((a, b) =>
        (priorityRank(a) - priorityRank(b)) * direction || newestFirst(a, b));
    }
    return {
      todos: filteredTodos,
      version: dataVersion
    }
  }, [todoList, dataVersion, statusFilter, sortBy, sortDirection]);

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
          {todos.map(todo => <TodoListItem key={todo.id} todo={todo} onUpdateTodo={onUpdateTodo} onCompleteTodo={onCompleteTodo} onChangePriority={onChangePriority} />)}
        </ul>
      )}
      <p className='todo-footer' aria-live='polite'>
        Showing {todos.length} of {todoList.length} {todoList.length === 1 ? 'todo' : 'todos'}
      </p>
    </>
  )
}

export default TodoList