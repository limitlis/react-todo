import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useReducer } from 'react';
import { TODO_ACTIONS, todoReducer, initialTodoState } from '@/reducers/todoReducer';

export default function ProfilePage() {
    const [state, dispatch] = useReducer(todoReducer, initialTodoState);
    const {
        email,
        token,
        logout,
    } = useAuth();
    
    const { todoList, isTodoListLoading, error } = state;

    const total = todoList.length;
    const completed = todoList.filter((t) => t.isCompleted).length;
    const active = total - completed;
    const progress = Math.round((completed / total) * 100) || 0;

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
                        throw new Error('unauthorized');
                    }
                    throw new Error((await response.json()).message);
                }
                const { tasks: todos } = await response.json();
                if (!ignore) {
                    dispatch({ type: TODO_ACTIONS.FETCH_SUCCESS, payload: { todos } });
                }
            } catch (err) {
                if (!ignore) {
                    dispatch({
                        type: TODO_ACTIONS.FETCH_ERROR,
                        payload: { message: `Error fetching todos: ${err.message}`, isFilterError: false },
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
            <hr />
            <main className="container">
                <hgroup>
                    <h2>Profile</h2>
                    <p className="hero-tagline">Welcome back, { email }</p>
                </hgroup>
                <section>
                    { error && <p role="alert">{ error }</p> }
                    { isTodoListLoading ? (
                        <p aria-busy="true">Loading todo statistics...</p>
                    ) : (
                        <>
                            <h3>Your Stats</h3>
                            <ul>
                                <li>Total: { total }</li>
                                <li>Completed: { completed }</li>
                                <li>Active: { active }</li>
                            </ul>
                            <label htmlFor="progress">Completion Progress: {progress}%
                                <progress className="progress-primary" value={progress} max="100" id="progress">{progress}%</progress>
                            </label>
                        </>
                    ) }
                </section>
            </main>
        </>
    )
}