import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useReducer } from 'react';
import { TODO_ACTIONS, todoReducer, initialTodoState } from '@/reducers/todoReducer';
import TodoStats from '@/shared/TodoStats.jsx';
import { apiError, friendlyMessage } from '@/utils/apiErrors.js';

export default function ProfilePage() {
    const [state, dispatch] = useReducer(todoReducer, initialTodoState);
    const {
        email,
        token,
        logout,
    } = useAuth();
    
    const { todoList, isTodoListLoading, error } = state;

    useEffect(() => {
        if (!token) return;
        let ignore = false;
        (async function fetchTodos() {
            dispatch({ type: TODO_ACTIONS.FETCH_START });
            try {
                const params = new URLSearchParams({ limit: 999 });
                const response = await fetch(`/api/tasks?${params}`, {
                    headers: { 'X-CSRF-TOKEN': token },
                    credentials: 'include',
                });
                if (!response.ok) {
                    if (response.status === 401) {
                        logout();
                    }
                    throw apiError(response);
                }
                const { tasks: todos } = await response.json();
                if (!ignore) {
                    dispatch({ type: TODO_ACTIONS.FETCH_SUCCESS, payload: { todos } });
                }
            } catch (err) {
                if (!ignore) {
                    dispatch({
                        type: TODO_ACTIONS.FETCH_ERROR,
                        payload: { message: `Couldn't load your todo stats. ${friendlyMessage(err)}`, isFilterError: false },
                    });
                }
            }
        })();
        return () => {
            ignore = true;
        };
    }, [token, logout]);
    
    return (
        <>
            <main className="shell page">
                <div className="page-header block">
                    <h1 className="page-title">Profile</h1>
                    <p className="page-subtitle">Welcome back, { email }</p>
                </div>
                { error && <p role="alert" className="alert alert-error">{ error }</p> }
                { isTodoListLoading ? (
                    <p aria-busy="true" className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                        <span className="spinner text-brand-500" /> Loading todo statistics...
                    </p>
                ) : (
                    <TodoStats todoList={todoList} ariaLabel="Your stats" />
                ) }
            </main>
        </>
    )
}