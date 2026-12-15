// One select that sets both the sort field and direction.
const SORT_OPTIONS = [
    { value: 'createdAt:desc', label: 'Newest first' },
    { value: 'createdAt:asc', label: 'Oldest first' },
    { value: 'title:asc', label: 'Title A–Z' },
    { value: 'title:desc', label: 'Title Z–A' },
    { value: 'priority:desc', label: 'Priority: high first' },
    { value: 'priority:asc', label: 'Priority: low first' },
];

export default function SortBy({ sortBy, sortDirection, onSortChange }) {
    function handleChange(event) {
        const [nextSortBy, nextSortDirection] = event.target.value.split(':');
        onSortChange({ sortBy: nextSortBy, sortDirection: nextSortDirection });
    }

    return (
        <div className='sm:w-48'>
            <label htmlFor='sortBy' className='sr-only'>Sort todos</label>
            <select
                id='sortBy'
                className='input select'
                value={`${sortBy}:${sortDirection}`}
                onChange={handleChange}
            >
                {SORT_OPTIONS.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </select>
        </div>
    )
}
