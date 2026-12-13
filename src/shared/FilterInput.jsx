import { SearchIcon } from '@/shared/Icons.jsx';

export default function FilterInput({ filterTerm, onFilterChange, ref }) {
    return (
        <div className='input-with-icon sm:w-56'>
            <label htmlFor='filterInput' className='sr-only'>Search</label>
            <SearchIcon />
            <input
                type='search'
                id='filterInput'
                ref={ref}
                className='input'
                value={filterTerm}
                onChange={(e) => onFilterChange(e.target.value)}
                placeholder='Search todos…'
            />
        </div>
    )
}
