import { CheckCircleIcon, ClockIcon, ListIcon } from '@/shared/Icons.jsx';

export default function TodoStats({ todoList, showProgress = true, ariaLabel = 'Todo summary' }) {
    const total = todoList.length;
    const completed = todoList.filter((todo) => todo.isCompleted).length;
    const active = total - completed;
    const progress = total ? Math.round((completed / total) * 100) : 0;

    const stats = [
        { label: 'Active', value: active, Icon: ClockIcon, tone: 'bg-fuchsia-50 text-fuchsia-600 dark:bg-fuchsia-500/15 dark:text-fuchsia-300' },
        { label: 'Completed', value: completed, Icon: CheckCircleIcon, tone: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300' },
        { label: 'Total', value: total, Icon: ListIcon, tone: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300' },
    ];

    return (
        <section aria-label={ariaLabel}>
            <div className='stats'>
                {stats.map(({ label, value, Icon, tone }) => (
                    <div key={label} className='card stat' data-stat={label.toLowerCase()}>
                        <span className={`stat-icon ${tone}`}><Icon /></span>
                        <div>
                            <p className='stat-label'>{label}</p>
                            <p className='stat-value'>{value}</p>
                        </div>
                    </div>
                ))}
            </div>
            {showProgress && (
            <div className='mb-6 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400'>
                <div
                    className='progress'
                    role='progressbar'
                    aria-label='Overall progress'
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                >
                    <div className='progress-bar' style={{ width: `${progress}%` }} />
                </div>
                <span className='shrink-0 font-medium tabular-nums'>{progress}% done</span>
            </div>
            )}
        </section>
    );
}
