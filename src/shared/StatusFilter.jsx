import { useSearchParams } from 'react-router';

const STATUSES = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStatus = searchParams.get('status') || 'all';

  const handleStatusChange = (status) => {
    const nextParams = new URLSearchParams(searchParams);

    if (status === 'all') {
      // Remove status param for 'all' to keep URL clean
      nextParams.delete('status');
    } else {
      nextParams.set('status', status);
    }

    // Reset pagination when filter changes
    nextParams.set('page', '0');
    if (!nextParams.get('limit')) {
      nextParams.set('limit', '99');
    }

    setSearchParams(nextParams);
  };

  return (
    <div className='segmented' role='group' aria-label='Filter todos by status'>
      {STATUSES.map(({ value, label }) => (
        <button
          key={value}
          type='button'
          className='segmented-item flex-1 sm:flex-none'
          aria-pressed={currentStatus === value}
          onClick={() => handleStatusChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default StatusFilter;
