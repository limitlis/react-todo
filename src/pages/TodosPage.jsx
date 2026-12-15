import { useEffect, useReducer, useRef } from 'react';
import TodoForm from '@/features/Todos/TodoForm.jsx';
import TodoList from '@/features/Todos/TodoList/TodoList.jsx'
import SortBy from '@/shared/SortBy.jsx';
import useDebounce from '@/utils/useDebounce.js';
import FilterInput from '@/shared/FilterInput.jsx';
import { todoReducer, initialTodoState } from '@/reducers/todoReducer.js';
import { TODO_ACTIONS } from '@/reducers/todoReducer.js';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useSearchParams } from 'react-router';
import StatusFilter from '@/shared/StatusFilter';
import TodoStats from '@/shared/TodoStats.jsx';
import { DEFAULT_STATUS } from '@/utils/todoStatus.js';
import { apiError, friendlyMessage } from '@/utils/apiErrors.js';
import { sanitizeText } from '@/utils/validation.js';
import { AlertIcon, XIcon } from '@/shared/Icons.jsx';

export default function TodosPage() {
    const { token, logout } = useAuth();
    const [searchParams, _setSearchParams] = useSearchParams();
    const [state, dispatch] = useReducer(todoReducer, initialTodoState);
    const newTodoInputRef = useRef(null);
    
    const {
        todoList,
        sortBy,
        sortDirection,
        filterTerm,
        error,
        filterError,
        isTodoListLoading,
        dataVersion
    } = state;
    
    const debouncedFilterTerm = useDebounce(filterTerm, 300); 
    const searchTerm = sanitizeText(debouncedFilterTerm);

    const isPrioritySort = sortBy === 'priority';
    const serverSortBy = isPrioritySort ? 'createdAt' : sortBy;
    const serverSortDirection = isPrioritySort ? 'desc' : sortDirection;

    const handleFilterChange = (newTerm) => dispatch({type: TODO_ACTIONS.SET_FILTER, payload: { filterTerm: newTerm }});

    const statusFilter = searchParams.get('status') || DEFAULT_STATUS;
    const pageParam = parseInt(searchParams.get('page') ?? '0', 10);
    const limitParam = parseInt(searchParams.get('limit') ?? '99', 10);
    const page = Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0;
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 99;

    useEffect(() => {
        if (!token) return;
        // prefixing with `_` due to linter
        let _dataFetched = false;
        (async function fetchTodos() {
            dispatch({ type: TODO_ACTIONS.FETCH_START });
            try {
                const paramsObject = {
                    sortBy: serverSortBy,
                    sortDirection: serverSortDirection,
                    page: String(page),
                    limit: String(limit),
                }
                if (searchTerm) {
                   paramsObject.find = searchTerm;
                }
                const params = new URLSearchParams(paramsObject);
                const response = await fetch(`/api/tasks?${params}`, {
                    headers: {
                        'X-CSRF-TOKEN': token,
                    },
                    credentials: 'include',
                });
                if (response.ok) {
                    // prefixing pagination as `_pagination` due to linter
                    const { tasks: todos, _pagination } = await response.json();
                    dispatch({
                        type: TODO_ACTIONS.FETCH_SUCCESS,
                        payload: { todos },
                    });
                } else {
                    if (response.status === 401) {
                        logout();
                        throw apiError(response);
                    } else {
                        throw apiError(response);
                    }
                }
            } catch (error) {
                if (searchTerm || serverSortBy !== 'createdAt' || serverSortDirection !== 'desc') {
                    dispatch({
                        type: TODO_ACTIONS.FETCH_ERROR,
                        payload: {
                            message: `Couldn't filter or sort your todos. ${friendlyMessage(error)}`,
                            isFilterError: true,
                        },
                    });
                } else {
                    dispatch({
                        type: TODO_ACTIONS.FETCH_ERROR,
                        payload: {
                            message: `Couldn't load your todos. ${friendlyMessage(error)}`,
                            isFilterError: false,
                        },
                    });
                }
            }
        })();
        return () => {
            _dataFetched = true;
        }
    }, [token, serverSortBy, serverSortDirection, searchTerm, page, limit, logout]);
    
    async function addTodo(todoTitle, priority) {
        if (todoTitle?.length) {
            const tmpID = Date.now();
            const newTodo = {
                id: tmpID,
                title: todoTitle,
                priority,
                isCompleted: false
            }

            dispatch({
                type: TODO_ACTIONS.ADD_TODO_START,
                payload: {
                    todo: newTodo,
                },
            });
            try {
                // oxlint-disable-next-line no-unused-vars
                const { id, ...payload } = newTodo;
                const response = await fetch(`/api/tasks`, {
                    method: 'POST',
                    body: JSON.stringify(payload),
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': token,
                    },
                    credentials: 'include',
                });
                if (response.ok) {
                    const newTodo = await response.json();
                    dispatch({
                        type: TODO_ACTIONS.ADD_TODO_SUCCESS,
                        payload: {
                            todo: newTodo,
                            tmpID,
                        },
                    });
                } else {
                    if (response.status === 401) logout();
                    throw apiError(response);
                }
            } catch (error) {
                dispatch({
                    type: TODO_ACTIONS.ADD_TODO_ERROR,
                    payload: {
                        tmpID,
                        message: `Couldn't add that todo. ${friendlyMessage(error)}`
                    },
                });
            }

        }
    }
    async function completeTodo(id) {
        if (!id) return;
        const tmpTodo = todoList.find((todo) => todo.id === id);
        dispatch({
            type: TODO_ACTIONS.COMPLETE_TODO_START,
            payload: {
                id,
                isCompleted: !tmpTodo.isCompleted
            },
        });
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                body: JSON.stringify({ 'isCompleted': !tmpTodo?.isCompleted }),
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                credentials: 'include',
            });
            if (!response.ok) {
                if (response.status === 401) logout();
                throw apiError(response);
            }
            dispatch({
                type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS
            });
        } catch (error) {
            dispatch({
                type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
                payload: {
                    originalTodo: tmpTodo,
                    message: `Couldn't update that todo. ${friendlyMessage(error)}`,
                },
            });
        }

    }
    async function changePriority(todo, priority) {
        dispatch({ type: TODO_ACTIONS.UPDATE_TODO_START, payload: { todo: { ...todo, priority } } });
        try {
            const response = await fetch(`/api/tasks/${todo.id}`, {
                method: 'PATCH',
                body: JSON.stringify({ priority }),
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                credentials: 'include',
            });
            if (!response.ok) {
                if (response.status === 401) logout();
                throw apiError(response);
            }
            dispatch({ type: TODO_ACTIONS.UPDATE_TODO_SUCCESS });
        } catch (error) {
            dispatch({
                type: TODO_ACTIONS.UPDATE_TODO_ERROR,
                payload: { originalTodo: todo, message: `Couldn't change the priority. ${friendlyMessage(error)}` },
            });
        }
    }
    async function updateTodo(editedTodo) {
        let editedTodoPreviousState = todoList.find((todo) => todo.id === editedTodo.id);
        dispatch({
            type: TODO_ACTIONS.UPDATE_TODO_START,
            payload: {
                todo: editedTodo,
            },
        });
        try {
            const response = await fetch(`/api/tasks/${editedTodo.id}`, {
                method: 'PATCH',
                body: JSON.stringify({ title: editedTodo.title, 'isCompleted': editedTodo.isCompleted }),
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                credentials: 'include',
            });
            
            if (!response.ok) {
                if (response.status === 401) logout();
                throw apiError(response);
            }
            dispatch({
                type: TODO_ACTIONS.UPDATE_TODO_SUCCESS,
            });
        } catch (error) {
            dispatch({
                type: TODO_ACTIONS.UPDATE_TODO_ERROR,
                payload: {
                    originalTodo: editedTodoPreviousState,
                    message: `Couldn't save your changes. ${friendlyMessage(error)}`,
                },
            });
        }
    }


    return (
        <main className='shell page'>

            <div className='page-header'>
                <div>
                    <h1 className='page-title'>My todos</h1>
                </div>
            </div>

            {error !== '' && (
                <div className='alert alert-error' role='alert'>
                    <AlertIcon className='mt-0.5 size-4 shrink-0' />
                    <p className='alert-body'>{error}</p>
                    <button type='button' className='alert-close' aria-label='Dismiss error' onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}>
                        <XIcon />
                    </button>
                </div>
            )}
            {filterError !== '' && (
                <div className='alert alert-error' role='alert'>
                    <AlertIcon className='mt-0.5 size-4 shrink-0' />
                    <p className='alert-body'>
                        {filterError}
                        <button type='button' className='alert-action' onClick={() => dispatch({ type: TODO_ACTIONS.RESET_FILTERS })}>Reset filters</button>
                    </p>
                    <button type='button' className='alert-close' aria-label='Dismiss error' onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })}>
                        <XIcon />
                    </button>
                </div>
            )}
            <TodoStats todoList={todoList} />
            <section className='card todo-panel' aria-busy={isTodoListLoading}>
                <div className='todo-toolbar'>
                    <StatusFilter />
                    <div className='todo-toolbar-controls'>
                        {isTodoListLoading && (
                            <span className='spinner hidden text-brand-500 sm:inline-block' role='status' aria-label='Loading todos' />
                        )}
                        <FilterInput filterTerm={filterTerm} onFilterChange={handleFilterChange} />
                        <SortBy
                            sortBy={sortBy}
                            sortDirection={sortDirection}
                            onSortChange={(payload) => dispatch({ type: TODO_ACTIONS.SET_SORT, payload })}
                        />
                    </div>
                </div>
                <TodoForm onAddTodo={addTodo} ref={newTodoInputRef} />
                <TodoList todoList={todoList} onUpdateTodo={updateTodo} onCompleteTodo={completeTodo} onChangePriority={changePriority} dataVersion={dataVersion} statusFilter={statusFilter} sortBy={sortBy} sortDirection={sortDirection} />
            </section>
        </main>
    )
}
