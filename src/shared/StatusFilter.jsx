import { useSearchParams } from 'react-router';
import { DEFAULT_STATUS } from '@/utils/todoStatus.js';

const STATUSES = [
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'all', label: 'All' },
];

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStatus = searchParams.get('status') || DEFAULT_STATUS;

  const handleStatusChange = (status) => {
    const nextParams = new URLSearchParams(searchParams);

    if (status === DEFAULT_STATUS) {
      // Remove the status param for the default tab to keep the URL clean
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
