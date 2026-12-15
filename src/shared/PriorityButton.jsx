import { useEffect, useRef, useState } from 'react';
import { PriorityHighIcon, PriorityLowIcon, PriorityMediumIcon } from '@/shared/Icons.jsx';

// A todo without a priority counts as medium by default.
const NEXT = { medium: 'high', high: 'low', low: 'medium' };

const LEVELS = {
    high: {
        label: 'High',
        Icon: PriorityHighIcon,
        tone: 'text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-500/15 dark:hover:text-red-300',
    },
    medium: {
        label: 'Medium',
        Icon: PriorityMediumIcon,
        tone: 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300',
    },
    low: {
        label: 'Low',
        Icon: PriorityLowIcon,
        tone: 'text-sky-600 hover:bg-sky-50 hover:text-sky-700 dark:text-sky-400 dark:hover:bg-sky-500/15 dark:hover:text-sky-300',
    },
};

const SETTLE_MS = 500;

export default function PriorityButton({ priority, subject, onChange, disabled = false, className = '', settleMs = SETTLE_MS }) {
    const saved = priority in LEVELS ? priority : 'medium';
    const [pending, setPending] = useState(null);
    const timer = useRef(null);
    const latest = useRef({ saved, pending: null, onChange });

    useEffect(() => {
        latest.current.saved = saved;
        latest.current.onChange = onChange;
    });

    function commit() {
        clearTimeout(timer.current);
        const { pending: next, saved: current, onChange: save } = latest.current;
        latest.current.pending = null;
        setPending(null);
        if (next && next !== current) save(next);
    }

    // Leaving the page mid-wait still saves the last choice.
    useEffect(() => () => {
        clearTimeout(timer.current);
        const { pending: next, saved: current, onChange: save } = latest.current;
        if (next && next !== current) save(next);
    }, []);

    function cycle() {
        const next = NEXT[pending ?? saved];
        // Nothing to save yet (the add form): report the choice right away.
        if (settleMs === 0) {
            onChange(next);
            return;
        }
        latest.current.pending = next;
        setPending(next);
        clearTimeout(timer.current);
        timer.current = setTimeout(commit, settleMs);
    }

    const { label, Icon, tone } = LEVELS[pending ?? saved];
    const description = `${label} priority${subject ? ` for "${subject}"` : ''}.`;

    return (
        <button
            type='button'
            className={`icon-btn shrink-0 disabled:pointer-events-none disabled:opacity-40 ${tone} ${className}`}
            onClick={cycle}
            disabled={disabled}
            aria-label={disabled ? description : `${description} Click to change.`}
            title={`${label} priority. Click to change.`}
        >
            <Icon className='size-6' />
        </button>
    );
}
