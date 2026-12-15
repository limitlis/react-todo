function Icon({ children, className = 'size-4', ...props }) {
    return (
        <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
            focusable='false'
            className={className}
            {...props}
        >
            {children}
        </svg>
    );
}

export const CheckIcon = (props) => <Icon {...props}><path d='M20 6 9 17l-5-5' /></Icon>;
export const PlusIcon = (props) => <Icon {...props}><path d='M12 5v14M5 12h14' /></Icon>;
export const SearchIcon = (props) => <Icon {...props}><circle cx='11' cy='11' r='7' /><path d='m20 20-3.5-3.5' /></Icon>;
export const PencilIcon = (props) => <Icon {...props}><path d='M12 20h9' /><path d='M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z' /></Icon>;
export const XIcon = (props) => <Icon {...props}><path d='M18 6 6 18M6 6l12 12' /></Icon>;
export const MenuIcon = (props) => <Icon {...props}><path d='M4 6h16M4 12h16M4 18h16' /></Icon>;
export const ListIcon = (props) => <Icon {...props}><path d='M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01' /></Icon>;
export const ClockIcon = (props) => <Icon {...props}><circle cx='12' cy='12' r='9' /><path d='M12 7v5l3 2' /></Icon>;
export const CheckCircleIcon = (props) => <Icon {...props}><circle cx='12' cy='12' r='9' /><path d='m8.5 12 2.5 2.5 4.5-5' /></Icon>;
export const CalendarIcon = (props) => <Icon {...props}><rect x='3' y='5' width='18' height='16' rx='2' /><path d='M16 3v4M8 3v4M3 10h18' /></Icon>;
export const LogOutIcon = (props) => <Icon {...props}><path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' /><path d='m16 17 5-5-5-5M21 12H9' /></Icon>;
export const AlertIcon = (props) => <Icon {...props}><circle cx='12' cy='12' r='9' /><path d='M12 8v4M12 16h.01' /></Icon>;

// Signal-strength bars: the dimmed bars are the levels that aren't reached.
export const PriorityLowIcon = (props) => <Icon {...props}>
    <path strokeOpacity='.4' d='M14 20h.01M18 20h.01' />
    <path d='M6 20v-4m4 4v-8' />
</Icon>;
export const PriorityMediumIcon = (props) => <Icon {...props}>
    <path strokeOpacity='.4' d='M18 20h.01' />
    <path d='M6 20v-4m4 4v-8m4 8V8' />
</Icon>;
export const PriorityHighIcon = (props) => <Icon {...props}><path d='M6 20v-4m4 4v-8m4 8V8m4 12V4' /></Icon>;
