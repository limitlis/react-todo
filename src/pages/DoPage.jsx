import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { Link } from 'react-router';
import confetti from 'canvas-confetti';
import MotivationGif from '@/features/Do/MotivationGif.jsx';
import { todoReducer, initialTodoState, TODO_ACTIONS } from '@/reducers/todoReducer.js';
import { useAuth } from '@/contexts/AuthContext.jsx';
import PriorityButton from '@/shared/PriorityButton.jsx';
import { priorityRank } from '@/utils/priority.js';
import { apiError, friendlyMessage } from '@/utils/apiErrors.js';
import { AlertIcon, CheckIcon } from '@/shared/Icons.jsx';

// Highest priority first, then oldest first.
const byPriorityThenAge = (a, b) =>
    priorityRank(b) - priorityRank(a) || String(a.createdAt).localeCompare(String(b.createdAt));

// Unfinished todos, plus the one just finished until "Next" is clicked.
const buildQueue = (todos, doneId) =>
    todos.filter((t) => !t.isCompleted || t.id === doneId).sort(byPriorityThenAge);

// Confetti falls from just under the sticky header (h-16, 64px). Its canvas
// sits below the header's z-20, so pieces slide out from behind it.
function rainConfetti() {
    const y = 64 / window.innerHeight;
    [0.2, 0.5, 0.8].forEach((x) => confetti({
        particleCount: 60,
        angle: 270, // straight down
        spread: 70,
        startVelocity: 30,
        gravity: 0.9,
        ticks: 300,
        origin: { x, y },
        zIndex: 10,
        disableForReducedMotion: true,
    }));
}

export default function DoPage() {
    const { token, logout } = useAuth();
    // Fetching and completing use the shared todo reducer. The rest is only
    // about this page, so it stays in local state.
    const [{ todoList, error, isTodoListLoading }, dispatch] = useReducer(todoReducer, initialTodoState);
    const [currentId, setCurrentId] = useState(null); // the todo on screen
    const [gifRound, setGifRound] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const [doneId, setDoneId] = useState(null); // finished, waiting for "Next"
    const [loadFailed, setLoadFailed] = useState(false);
    const [loadAttempt, setLoadAttempt] = useState(0);

    const request = useCallback(async (url, options = {}) => {
        const response = await fetch(url, {
            ...options,
            headers: { 'X-CSRF-TOKEN': token, ...options.headers },
            credentials: 'include',
        });
        if (response.status === 401) logout();
        return response;
    }, [token, logout]);

    useEffect(() => {
        if (!token) return;
        let isStale = false;
        (async function loadQueue() {
            dispatch({ type: TODO_ACTIONS.FETCH_START });
            try {
                const params = new URLSearchParams({
                    isCompleted: 'false',
                    sortBy: 'createdAt',
                    sortDirection: 'asc',
                    limit: '100',
                });
                const response = await request(`/api/tasks?${params}`);

                if (!response.ok && response.status !== 404) {
                    throw apiError(response);
                }
                const tasks = response.ok ? (await response.json()).tasks : [];
                if (isStale) return;
                dispatch({ type: TODO_ACTIONS.FETCH_SUCCESS, payload: { todos: tasks } });
                setCurrentId(buildQueue(tasks, null)[0]?.id ?? null);
            } catch (error) {
                if (isStale) return;
                setLoadFailed(true);
                dispatch({
                    type: TODO_ACTIONS.FETCH_ERROR,
                    payload: { message: `Couldn't load your todos. ${friendlyMessage(error)}`, isFilterError: false },
                });
            }
        })();
        return () => { isStale = true; };
    }, [token, request, loadAttempt]);

    const queue = useMemo(() => buildQueue(todoList, doneId), [todoList, doneId]);
    const count = queue.length;
    const index = Math.max(0, queue.findIndex((t) => t.id === currentId));
    const todo = queue[index] ?? null;
    const nextTodo = queue[(index + 1) % count]; // wraps around

    async function completeTodo() {
        const completing = todo;
        setIsSaving(true);
        dispatch({ type: TODO_ACTIONS.CLEAR_ERROR });
        // With nothing left after this one, go straight to the empty state.
        if (count > 1) setDoneId(completing.id);
        dispatch({ type: TODO_ACTIONS.COMPLETE_TODO_START, payload: { id: completing.id, isCompleted: true } });
        try {
            const response = await request(`/api/tasks/${completing.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isCompleted: true }),
            });
            if (!response.ok) throw apiError(response);

            dispatch({ type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS });
            rainConfetti();
        } catch (error) {
            setDoneId(null);
            dispatch({
                type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
                payload: { originalTodo: completing, message: `Couldn't complete that todo. ${friendlyMessage(error)}` },
            });
        } finally {
            setIsSaving(false);
        }
    }

    // Priority re-sorts the queue, but the todo on screen stays put.
    async function changePriority(priority) {
        const changing = todo;
        dispatch({ type: TODO_ACTIONS.UPDATE_TODO_START, payload: { todo: { ...changing, priority } } });
        try {
            const response = await request(`/api/tasks/${changing.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ priority }),
            });
            if (!response.ok) throw apiError(response);
            dispatch({ type: TODO_ACTIONS.UPDATE_TODO_SUCCESS });
        } catch (error) {
            dispatch({
                type: TODO_ACTIONS.UPDATE_TODO_ERROR,
                payload: { originalTodo: changing, message: `Couldn't change the priority. ${friendlyMessage(error)}` },
            });
        }
    }

    function showNext() {
        setDoneId(null); // drops the finished todo from the queue
        setCurrentId(nextTodo.id);
        setGifRound((round) => round + 1);
    }

    function showSkipped() {
        setCurrentId(nextTodo.id);
        setGifRound((round) => round + 1);
    }

    function retry() {
        setLoadFailed(false);
        setLoadAttempt((attempt) => attempt + 1);
    }

    const isLoading = isTodoListLoading && !loadFailed;
    const isDone = doneId !== null;
    const mode = todo ? 'do' : 'empty';

    return (
        <main className='shell page'>
            <div className='mx-auto max-w-xl'>
                {error && (
                    <div className='alert alert-error' role='alert'>
                        <AlertIcon className='mt-0.5 size-4 shrink-0' />
                        <p className='alert-body'>
                            {error}
                            {loadFailed && (
                                <button type='button' className='alert-action' onClick={retry}>Try again</button>
                            )}
                        </p>
                    </div>
                )}

                {!loadFailed && (<>
                <section className='card do-card' aria-live='polite' aria-busy={isLoading}>
                    {isLoading && <div className='skeleton h-7 w-2/3 rounded-lg' />}

                    {todo && (
                        <>
                            <div className='flex h-8 w-full items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400'>
                                <span>{index + 1} of {count}</span>
                                {!isDone && count > 1 && (
                                    <button type='button' className='btn btn-ghost btn-sm' onClick={showSkipped} disabled={isSaving}>
                                        Skip
                                    </button>
                                )}
                            </div>
                            <div className='flex w-full items-center justify-center gap-2 py-2'>
                                <PriorityButton key={todo.id} priority={todo.priority} subject={todo.title} onChange={changePriority} disabled={isDone} />
                                <h2 className={`min-w-0 text-left text-2xl break-words ${isDone ? 'line-through opacity-60' : ''}`}>{todo.title}</h2>
                            </div>
                            {isDone ? (
                                <button key='next' type='button' className='btn btn-primary w-full py-2.5' onClick={showNext} disabled={isSaving}>
                                    {isSaving && <span className='spinner' />}
                                    Next
                                </button>
                            ) : (
                                <button key='done' type='button' className='btn btn-primary w-full py-2.5' onClick={completeTodo} disabled={isSaving}>
                                    <CheckIcon />
                                    Done
                                </button>
                            )}
                        </>
                    )}

                    {!isLoading && !todo && (
                        <>
                            <h2 className='text-xl'>Nothing to do!</h2>
                            <Link to='/todos' className='btn btn-primary'>Add new todo</Link>
                        </>
                    )}
                </section>

                {isLoading ? (
                    <div role='status' aria-label='Loading'>
                        <div className='gif-frame skeleton' />
                        <p className='mt-1 text-xs'>&nbsp;</p>
                    </div>
                ) : (
                    <MotivationGif key={`${mode}-${gifRound}`} mode={mode} />
                )}
                </>)}
            </div>
        </main>
    );
}
