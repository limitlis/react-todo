import { useMemo } from 'react';
import TodoListItem from './TodoListItem'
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
        return 'No completed todos yet. Complete some tasks to see them here.';
      case 'active':
        return 'No active todos. Add a todo above to get started.';
      case 'all':
      default:
        return 'Add todo above to get started.';
    }
  };

  return (
    filteredTodoList.todos?.length === 0 ?
      <p>{getEmptyMessage()}</p>
      :
        <ul>
        {
          filteredTodoList.todos.map(todo => <TodoListItem key={todo.id} todo={todo} onUpdateTodo={onUpdateTodo} onCompleteTodo={onCompleteTodo} /> )
        }
      </ul>
    )
}

export default TodoList